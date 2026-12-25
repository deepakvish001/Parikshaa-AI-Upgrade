import sys


def rising_line(n, medals, mentor):
    # medals[i] and mentor[i] belong to student i, for i = 1..n. Return (length, students).
    line = [1] * (n + 1)
    for i in range(2, n + 1):
        boss = mentor[i]
        if medals[i] > medals[boss]:
            line[i] = line[boss] + 1  # viz: grow
    top = max(line[1:])
    return top, top * line[1:].count(top)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    medals = [0] + data[1:n + 1]
    mentor = [0, 0] + data[n + 1:]
    print(*rising_line(n, medals, mentor))


main()
