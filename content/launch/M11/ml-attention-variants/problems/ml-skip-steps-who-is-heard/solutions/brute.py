import sys


def who_is_heard(n, seats, gaps):
    mix = [{i: 1.0} for i in range(n)]
    for k, g in zip(seats, gaps):
        new = []
        for i in range(n):
            places = [i - a * g for a in range(k) if i - a * g >= 0]
            row = {}
            for p in places:
                for j, c in mix[p].items():
                    row[j] = row.get(j, 0.0) + c / len(places)
            new.append(row)
        mix = new
    last = mix[n - 1]
    return len(last), [100.0 * last.get(j, 0.0) for j in range(n)]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, L = data[at], data[at + 1]
        at += 2
        seats = data[at:at + L]
        at += L
        gaps = data[at:at + L]
        at += L
        heard, shares = who_is_heard(n, seats, gaps)
        print(heard)
        print(" ".join("%.8f" % v for v in shares))


main()
