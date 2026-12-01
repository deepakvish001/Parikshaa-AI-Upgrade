import sys

sys.setrecursionlimit(10000)


def place(p, order, w, k, target, sums, group):
    if p == len(order):
        return True
    box = order[p]
    x = w[box]
    for j in range(k):
        if sums[j] + x > target:
            continue
        # SLOW: no symmetry rule, so every empty group is tried again; a NO answer
        # walks the same failing tree once for every way to number the groups.
        sums[j] += x
        group[box] = j + 1
        if place(p + 1, order, w, k, target, sums, group):
            return True
        sums[j] -= x
    return False


def split_groups(w, k):
    total = sum(w)
    if total % k != 0:
        return None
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
