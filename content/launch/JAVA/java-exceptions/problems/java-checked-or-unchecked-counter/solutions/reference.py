import sys


def main():
    lines = sys.stdin.read().split("\n")
    q, limit = map(int, lines[0].split())
    for i in range(1, q + 1):
        total = 0
        for w in map(int, lines[i].split()[1:]):
            if w <= 0:
                print(f"unchecked BadWeightException: bad weight {w}")
                break
            if w > limit:
                print(f"checked HeavyParcelException: over by {w - limit}")
                break
            total += -(-w // 100) * 10
        else:
            print(f"total {total}")


main()
