import sys


def fill_chairs(years):
    # years[0] is desk 1, who retires. Change the list and return the empty desk number.
    n = len(years)
    i = 0
    while 2 * i + 1 < n:
        c = 2 * i + 1
        if c + 1 < n and years[c + 1] >= years[c]:
            c += 1
        years[i] = years[c]  # viz: up
        i = c  # viz: gap
    years[i] = 0
    return i + 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    years = data[1:]
    print(fill_chairs(years))
    print(*years)


main()
