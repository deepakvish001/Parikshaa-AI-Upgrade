import sys


def busiest_day(n, d, p):
    # p: the list of gaps. Return (day, number of athletes) for days 1..d.
    same = [0] * (d + 1)
    for g in p:
        if g <= d:
            same[g] += 1
    here = [0] * (d + 1)
    for g in range(1, d + 1):
        if same[g]:
            c = same[g]
            here[g::g] = [x + c for x in here[g::g]]  # viz: add
    best = 1
    for day in range(2, d + 1):
        if here[day] > here[best]:
            best = day
    return best, here[best]


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    p = [int(x) for x in data[2 : 2 + n]]
    print(*busiest_day(n, d, p))


main()
