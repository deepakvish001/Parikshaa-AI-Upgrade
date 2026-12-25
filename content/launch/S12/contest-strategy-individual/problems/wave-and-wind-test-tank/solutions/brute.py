import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, h, budget = data[:3]
    boats = list(zip(data[3::2], data[4::2]))
    best = 0
    for x in [0] + [a + 1 for a, _ in boats]:
        for y in [0] + [b + 1 for _, b in boats]:
            if x + y <= budget:
                broken = sum(1 for a, b in boats if x > a or y > b)
                best = max(best, min(broken, (budget - x - y) // h))
    print(best)


main()
