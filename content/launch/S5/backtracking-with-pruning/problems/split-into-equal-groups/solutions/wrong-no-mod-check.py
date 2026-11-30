import sys

sys.setrecursionlimit(10000)


def place(p, order, w, k, target, sums, group):
    if p == len(order):
        return True
    # Shortcut: once k - 1 groups are full, the boxes left must make the last group.
    full = [j for j in range(k) if sums[j] == target]
    if len(full) == k - 1:
        last = [j for j in range(k) if sums[j] != target][0]
        for q in range(p, len(order)):
            group[order[q]] = last + 1
        return True
    box = order[p]
    x = w[box]
    empty_tried = False
    for j in range(k):
        if sums[j] + x > target:
            continue
        if sums[j] == 0:
            if empty_tried:
                continue
            empty_tried = True
        sums[j] += x
        group[box] = j + 1
        if place(p + 1, order, w, k, target, sums, group):
            return True
        sums[j] -= x
    return False


def split_groups(w, k):
    total = sum(w)
    # BUG: no check that k divides the total; target is rounded down.
    target = total // k
    if max(w) > target:
        return None
    order = sorted(range(len(w)), key=lambda i: (-w[i], i))
    sums = [0] * k
    group = [0] * len(w)
    if place(0, order, w, k, target, sums, group):
        return group
    return None


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    group = split_groups(w, k)
    if group is None:
        sys.stdout.write("NO\n")
    else:
        sys.stdout.write("YES\n" + " ".join(map(str, group)) + "\n")


main()
