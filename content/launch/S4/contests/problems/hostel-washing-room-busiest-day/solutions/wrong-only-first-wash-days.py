import sys


def busiest_day(d, a):
    # Return (the earliest most crowded day, the number of students on it).
    same = [0] * (d + 1)
    for v in a:
        same[v] += 1
    washers = [0] * (d + 1)
    for v in range(1, d + 1):
        here = same[v]
        if here:
            for day in range(v, d + 1, v):
                washers[day] += here  # viz: add
    best_day = max(sorted(set(a)), key=lambda day: washers[day])
    return best_day, washers[best_day]


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(*busiest_day(d, a))


main()
