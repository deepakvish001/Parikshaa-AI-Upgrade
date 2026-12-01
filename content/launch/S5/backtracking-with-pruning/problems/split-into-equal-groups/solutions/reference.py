import sys

sys.setrecursionlimit(10000)


def place(p, order, w, k, target, sums, group):
    # Base case: every box has a group, and no group passed the target, so every group is exactly the target.
    if p == len(order):
        return True  # viz: done
    box = order[p]
    x = w[box]
    empty_tried = False
    for j in range(k):
        # Rule check before we choose: the group must have room for this box.
        if sums[j] + x > target:
            continue
        # Symmetry: all empty groups look the same, so we try only the first empty one.
        if sums[j] == 0:
            if empty_tried:
                continue
            empty_tried = True
        sums[j] += x  # choose
        group[box] = j + 1  # viz: choose
        if place(p + 1, order, w, k, target, sums, group):  # explore
            return True
        sums[j] -= x  # viz: undo
    return False


def split_groups(w, k):
    total = sum(w)
    # Prune 1: k equal groups need a total that k divides.
    if total % k != 0:
        return None
    target = total // k
    # Prune 2: a box heavier than one group can never fit.
    if max(w) > target:
        return None
    # Heaviest first (equal weights keep their input order): big boxes fail early.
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
