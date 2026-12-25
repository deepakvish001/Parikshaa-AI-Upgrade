import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, q = data[:3]
    out = []
    for day in data[3:3 + q]:
        weeks = (day - 1) // 7
        working, weekday, answer = 6 * weeks, w, 0
        for _ in range(day - 7 * weeks):
            if weekday == 7:
                answer = 0
            else:
                working += 1
                answer = (working - 1) % n + 1
            weekday = 1 if weekday == 7 else weekday + 1
        out.append(answer)
    print(*out)


main()
