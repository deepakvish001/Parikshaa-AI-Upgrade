import sys

sys.setrecursionlimit(10000)


def work_pair(m):
    # Returns (work(m), work(m + 1)). On every level of the tree the piles have only
    # two neighbouring sizes, so the two values travel together. Depth is about log2(m) <= 57.
    if m == 1:
        result = (0, 2)  # viz: base
        return result
    h = m // 2
    # Leap of faith: work_pair(h) already gives work(h) and work(h + 1).
    a = work_pair(h)[0]
    b = work_pair(h)[1]
    if m % 2 == 0:
        # m = 2h splits into h + h; m + 1 = 2h + 1 splits into h + (h + 1).
        lo = m + 2 * a
        hi = m + 1 + a + b
    else:
        # m = 2h + 1 splits into h + (h + 1); m + 1 = 2h + 2 splits into (h + 1) + (h + 1).
        lo = m + a + b
        hi = m + 1 + 2 * b
    result = (lo, hi)  # viz: combine
    return result


def merge_work(n):
    return work_pair(n)[0]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(merge_work(int(data[1 + q]))))
    sys.stdout.write("\n".join(out) + "\n")


main()
