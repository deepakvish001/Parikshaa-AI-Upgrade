import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w, k = data[:3]
    wish = data[3:3 + h + w]
    rest = data[3 + h + w:]
    cells = [(rest[2 * i] - 1, h + rest[2 * i + 1] - 1) for i in range(k)]
    target = 0
    for i, bit in enumerate(wish):
        target |= bit << i
    seen = [0]
    out = []
    for r, c in cells:
        flip = (1 << r) | (1 << c)
        seen = seen + [s ^ flip for s in seen]
        out.append(seen.count(target) % 1000000007)
    print(*out)


main()
