import sys

sys.setrecursionlimit(10000)


def open_truck(t, k, target, line_w, used, truck):
    n = len(line_w)
    # Base case: k - 1 trucks are full, so the free parcels weigh exactly target. They are the last truck.
    if t == k - 1:
        for p in range(n):
            if not used[p]:
                truck[p] = t + 1
        return True
    # free_after[p] = weight of the free parcels at line positions p, p + 1, ..., n - 1 (for the bound).
    free_after = [0] * (n + 1)
    for p in range(n - 1, -1, -1):
        free_after[p] = free_after[p + 1] + (0 if used[p] else line_w[p])
    # Slow: no symmetry rule. The new truck may start with any free parcel, so the same set of
    # trucks is built again in every order.
    return load_truck(t, 0, 0, k, target, line_w, used, truck, free_after)


def load_truck(t, start, load, k, target, line_w, used, truck, free_after):
    # The truck is exactly full: open the next one.
    if load == target:
        return open_truck(t + 1, k, target, line_w, used, truck)
    tried = -1
    for p in range(start, len(line_w)):
        # Bound: all free parcels from here on cannot fill the truck, and later p only have less.
        if load + free_after[p] < target:
            break
        x = line_w[p]
        # Capacity, and equal weights: a parcel as heavy as the one that just failed fails too.
        if used[p] or load + x > target or x == tried:
            continue
        used[p] = True  # choose
        truck[p] = t + 1
        if load_truck(t, p + 1, load + x, k, target, line_w, used, truck, free_after):  # explore
            return True
        used[p] = False
        truck[p] = 0
        tried = x
        # Fail fast: x filled the truck exactly and still failed, so no other choice here can work.
        if load + x == target:
            break
    return False


def pack_trucks(w, k):
    total = sum(w)
    # Prune 1: k equal loads need a total that k divides.
    if total % k != 0:
        return None
    target = total // k
    # Prune 2: a parcel heavier than one truckload never fits.
    if max(w) > target:
        return None
    # The line: heaviest first, equal weights in input order.
    order = sorted(range(len(w)), key=lambda i: (-w[i], i))
    line_w = [w[i] for i in order]
    used = [False] * len(w)
    truck = [0] * len(w)
    if not open_truck(0, k, target, line_w, used, truck):
        return None
    answer = [0] * len(w)
    for p in range(len(w)):
        answer[order[p]] = truck[p]
    return answer


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    answer = pack_trucks(w, k)
    if answer is None:
        sys.stdout.write("NO\n")
    else:
        sys.stdout.write("YES\n" + " ".join(map(str, answer)) + "\n")


main()
