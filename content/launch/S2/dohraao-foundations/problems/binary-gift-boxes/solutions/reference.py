import sys

sys.setrecursionlimit(20000)


def count_sizes(lo, hi, last):
    # The boxes of this level have the sizes lo..hi, and hi is lo or lo + 1.
    # Sizes never grow from one level to the next, so a size is new exactly
    # when it is smaller than the last size counted.
    new = 0
    if hi < last:
        new += 1
        last = hi
    if lo < last:
        new += 1
        last = lo
    # Base case: every box of this level has size 1, so nothing splits any more.
    if hi == 1:
        return new  # viz: base
    small = lo if lo > 1 else hi  # viz: level
    # The next level holds the halves of the boxes that still split.
    return new + count_sizes(small // 2, (hi + 1) // 2, last)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        out.append(str(count_sizes(n, n, n + 1)))
    sys.stdout.write("\n".join(out) + "\n")


main()
