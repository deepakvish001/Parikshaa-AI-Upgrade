import sys


def main():
    data = sys.stdin.read().split()
    mod = 10**9 + 7
    for i in range(int(data[0])):
        n, s, k = map(int, data[3 * i + 1:3 * i + 4])
        seen = set()
        classes = 0
        for code in range(k**n):
            if code in seen:
                continue
            classes += 1
            tiles = []
            c = code
            for _ in range(n):
                tiles.append(c % k)
                c //= k
            while True:
                value = 0
                for x in reversed(tiles):
                    value = value * k + x
                if value in seen:
                    break
                seen.add(value)
                tiles = [tiles[(p - s) % n] for p in range(n)]
        print(classes % mod)


main()
