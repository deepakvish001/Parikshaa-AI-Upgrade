import sys


def count_sets(i, size, fun):
    # Prune: sizes are positive, so a set that is already too big only gets bigger.
    if size > cap:
        return 0  # viz: cut
    # Base case: every episode has been decided (picked or skipped).
    if i == n:
        ok = 1 if fun >= need else 0  # viz: leaf
        return ok
    # Pick episode i, then skip it. The two branches together cover every set.
    pick = count_sets(i + 1, size + s[i], fun + f[i])
    skip = count_sets(i + 1, size, fun)
    total = pick + skip  # viz: combine
    return total


def main():
    global n, cap, need, s, f
    data = sys.stdin.buffer.read().split()
    n, cap, need = int(data[0]), int(data[1]), int(data[2])
    s = [int(x) for x in data[3:3 + n]]
    f = [int(x) for x in data[3 + n:3 + 2 * n]]
    print(count_sets(0, 0, 0))


main()
