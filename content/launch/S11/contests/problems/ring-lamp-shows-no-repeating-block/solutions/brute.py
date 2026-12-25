import sys


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n = int(data[case + 1])
        full = (1 << n) - 1
        shows = set()
        for mask in range(1 << n):
            turns = [((mask << s) | (mask >> (n - s))) & full for s in range(n)]
            if mask & turns[1]:
                continue
            if len(set(turns)) == n:
                shows.add(min(turns))
        print(len(shows) % 1000000007)


main()
