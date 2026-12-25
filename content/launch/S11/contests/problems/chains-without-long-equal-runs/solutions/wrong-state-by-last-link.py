import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    length, c, d = data[0], data[1], data[2]
    a = data[3:]
    mod = 998244353
    ways = [dict() for _ in range(length + 1)]
    answer = 0
    for total in range(length + 1):
        if total == 0:
            states = [((-1, 0), 1)]
        else:
            states = list(ways[total].items())
        for (last, run), count in states:
            if total == length:
                answer = (answer + count) % mod
            for i in range(d):
                longer = run + 1 if i == last else 1
                if longer <= c and total + a[i] <= length:
                    key = (i, longer)
                    spot = ways[total + a[i]]
                    spot[key] = (spot.get(key, 0) + count) % mod
    print(answer)


main()
