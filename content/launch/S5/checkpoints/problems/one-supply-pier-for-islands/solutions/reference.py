import sys


def best_pier(pos, people):
    # Return (position, total sailing).
    everyone = sum(people)
    seen = 0
    pier = 0
    islands = sorted(zip(pos, people))
    for p, w in islands:
        seen += w  # viz: count
        if 2 * seen >= everyone:
            pier = p
            break
    total = sum(w * abs(p - pier) for p, w in zip(pos, people))
    return pier, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*best_pier(data[1:1 + n], data[1 + n:]))


main()
