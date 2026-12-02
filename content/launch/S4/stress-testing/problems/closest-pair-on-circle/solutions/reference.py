import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, L = int(data[0]), int(data[1])
    p = sorted(int(x) for x in data[2:2 + n])
    # Around the track, the lamps in sorted order cut it into n arcs: the n - 1 gaps between
    # neighbours, and the wrap-around arc from the last lamp past the gate to the first.
    ans = L
    for i in range(1, n):
        gap = p[i] - p[i - 1]
        ans = min(ans, gap)   # viz: gap
    wrap = L - p[n - 1] + p[0]
    ans = min(ans, wrap)   # viz: wrap
    sys.stdout.write(str(ans) + "\n")


main()
