import sys

sys.setrecursionlimit(20000)


def first_drop(a, i):
    # Base case: fewer than two values from i on, so no pair is left to compare.
    if i + 1 >= len(a):
        return -1  # viz: done
    left = a[i]
    right = a[i + 1]  # viz: compare
    # Base case: the pair (i, i + 1) goes down. It is the first, because every earlier pair was fine.
    if left > right:
        return i  # viz: drop
    # Equal neighbours are fine (non-decreasing). Leap of faith: check the pairs from i + 1 on.
    return first_drop(a, i + 1)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(v) for v in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        d = first_drop(a, 0)
        line = "SORTED" if d == -1 else str(d)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
