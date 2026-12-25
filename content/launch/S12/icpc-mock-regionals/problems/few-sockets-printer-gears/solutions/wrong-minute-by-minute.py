import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    printers = [data[3 + 3 * i:6 + 3 * i] for i in range(n)]
    minute = 0
    while True:
        minute += 1
        made = []
        for t, c, r in printers:
            full, rest = divmod(minute, c * t + r)
            made.append(full * c + min(c, rest // t))
        made.sort(reverse=True)
        if sum(made[:k]) >= m:
            print(minute)
            return


main()
