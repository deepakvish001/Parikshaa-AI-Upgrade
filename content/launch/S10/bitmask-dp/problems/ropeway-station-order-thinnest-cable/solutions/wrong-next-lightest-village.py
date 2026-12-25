import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    groups = [(int(s[::-1], 2), int(c)) for s, c in zip(data[2::2], data[3::2])]
    full = (1 << n) - 1
    placed = worst = 0

    def load(mask):
        return sum(c for g, c in groups if g & mask and g & (full ^ mask))

    for _ in range(n):
        value, i = min((load(placed | 1 << i), i) for i in range(n) if not placed >> i & 1)
        placed |= 1 << i
        worst = max(worst, value)
    print(worst)


main()
