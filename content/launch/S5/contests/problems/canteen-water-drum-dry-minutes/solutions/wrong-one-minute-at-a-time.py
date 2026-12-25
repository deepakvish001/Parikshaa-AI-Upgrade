import sys


def main():
    data = sys.stdin.read().split()
    C, T, n = int(data[0]), int(data[1]), int(data[2])
    pour = {}
    for i in range(n):
        when = int(data[3 + 2 * i])
        pour.setdefault(when, []).append(int(data[4 + 2 * i]))
    water, dry, spilled = C, 0, 0
    for minute in range(T + 1):
        for litres in pour.get(minute, []):
            for _ in [0]:
                water += litres
                if water > C:
                    spilled += water - C
                    water = C
        if minute < T:
            if water > 0:
                water -= 1
            else:
                dry += 1
    print(dry, spilled)


main()
