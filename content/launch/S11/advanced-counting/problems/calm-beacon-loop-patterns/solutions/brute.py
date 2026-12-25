import sys


def main():
    n, h = map(int, sys.stdin.read().split())
    found = set()
    for mask in range(2 ** n):
        steps = [1 if mask >> i & 1 else -1 for i in range(n)]
        if sum(steps) != 0:
            continue
        calm = True
        for start in range(n):
            running = 0
            for length in range(n):
                running += steps[(start + length) % n]
                if abs(running) > h:
                    calm = False
        if calm:
            found.add(min(tuple(steps[r:] + steps[:r]) for r in range(n)))
    print(len(found) % 1000000007)


main()
