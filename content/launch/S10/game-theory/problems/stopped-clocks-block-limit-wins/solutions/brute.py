import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, big = data[0], data[1]
    stopped = set()
    for i in range(m):
        for x in range(data[2 + 2 * i], data[3 + 2 * i] + 1):
            stopped ^= {x}
    top = max(stopped, default=0)
    count = 0
    for limit in range(1, big + 1):
        g = [0] * (top + 1)
        for x in range(1, top + 1):
            seen, rest = set(), 0
            for y in range(x, max(0, x - limit), -1):
                seen.add(rest)
                rest ^= g[y - 1] if y - 1 >= 1 else 0
            v = 0
            while v in seen:
                v += 1
            g[x] = v
        total = 0
        for x in stopped:
            total ^= g[x]
        count += total == 0
    print(count)


main()
