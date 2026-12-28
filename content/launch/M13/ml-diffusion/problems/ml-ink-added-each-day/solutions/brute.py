import sys


def picture_left(T, first, last, line):
    shares = []
    for day in range(1, T + 1):
        share = 1.0
        for d in range(1, day + 1):
            beta = first if T == 1 else first + (last - first) * (d - 1) / (T - 1)
            share *= 1 - beta
        shares.append(share)
    for day in range(1, T + 1):
        if shares[day - 1] < line:
            return shares, day
    return shares, 0


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        T, first, last, line = row.split()
        shares, day = picture_left(int(T), float(first), float(last), float(line))
        print(day)
        print(" ".join("%.6f" % s for s in shares))


main()
