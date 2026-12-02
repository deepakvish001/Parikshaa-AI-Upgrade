import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    # For each site r as the farthest tent, l is the first site within d of it.
    # The other 2 tents are any 2 of the m = r - l sites l..r - 1.
    l = 0
    ans = 0
    for r in range(n):
        while x[r] - x[l] > d:
            l += 1  # viz: move
        m = r - l
        ans += m * (m - 1) // 2  # viz: add
    sys.stdout.write(f"{ans}\n")


main()
