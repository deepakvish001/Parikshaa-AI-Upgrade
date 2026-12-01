import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # The window is days l..r (0-based) and total is their sales. n + 1 means "not found yet".
    NONE = n + 1
    best = NONE
    total = 0
    l = 0
    for r in range(n):
        total += a[r]  # grow: day r joins on the right
        while total >= S:  # the window reaches the target: record it, then try a shorter one
            best = min(best, r - l + 1)  # viz: fits
            total -= a[l]
            l += 1  # viz: shrink
    sys.stdout.write(f"{0 if best == NONE else best}\n")


main()
