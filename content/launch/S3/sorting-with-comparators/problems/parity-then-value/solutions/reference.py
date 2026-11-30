import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    vals = []
    for i in range(n):
        x = int(data[1 + i])
        vals.append(x)   # viz: read
    # In Python x % 2 is 0 or 1, also for negative x. Key: (0 for even, 1 for odd), then x for an
    # even number (small first) or -x for an odd number (big first).
    vals.sort(key=lambda v: (v % 2, v if v % 2 == 0 else -v))   # viz: sort
    for x in vals:
        out.append(x)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
