import sys


def min_max(a):
    # Both answers start from a real value of the list, never from 0.
    lo = a[0]
    hi = a[0]  # viz: start
    for i in range(1, len(a)):
        if a[i] < lo: lo = a[i]
        if a[i] > hi: hi = a[i]  # viz: check
    return lo, hi


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        lo, hi = min_max(a)
        out.append(f"{lo} {hi}")
    sys.stdout.write("\n".join(out) + "\n")


main()
