import sys


def final_shades(n, s, t, a):
    # a[i] is the starting shade of jet i + 1. Return the shades after t seconds.
    shades = list(a)
    reach = s
    t %= n
    while t and reach < n:
        if t & 1:
            for i in range(n - 1, reach - 1, -1):
                shades[i] ^= shades[i - reach]  # viz: mix
        t >>= 1
        reach *= 2
    return shades


def main():
    data = sys.stdin.read().split()
    n, s, t = int(data[0]), int(data[1]), int(data[2])
    print(*final_shades(n, s, t, [int(v) for v in data[3:]]))


main()
