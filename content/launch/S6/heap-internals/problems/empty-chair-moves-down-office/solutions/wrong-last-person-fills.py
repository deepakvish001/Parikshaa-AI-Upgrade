import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    years = data[1:]
    last = years.pop()
    n = len(years)
    i = 0
    if n:
        years[0] = last
        while 2 * i + 1 < n:
            c = 2 * i + 1
            if c + 1 < n and years[c + 1] > years[c]:
                c += 1
            if years[c] <= years[i]:
                break
            years[i], years[c] = years[c], years[i]
            i = c
    print(n + 1)
    print(*(years + [0]))


main()
