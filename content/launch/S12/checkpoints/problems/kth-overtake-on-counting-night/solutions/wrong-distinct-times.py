import sys
from fractions import Fraction


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    people = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    times = []
    for i in range(n):
        for j in range(i + 1, n):
            gap = people[i][0] - people[j][0]
            speed = people[j][1] - people[i][1]
            if gap * speed > 0:
                times.append(Fraction(gap, speed))
    times = sorted(set(times))
    if k > len(times):
        print(-1)
    else:
        print(times[k - 1].numerator, times[k - 1].denominator)


main()
