import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[0]
    pos = 1
    season = 0
    for _ in range(q):
        k = data[pos]
        row = data[pos + 1:pos + 1 + k]
        pos += k + 1
        total = sum(row)
        season += total
        print(total, len([x for x in row if x >= 50]))
    print("SEASON", season)


main()
