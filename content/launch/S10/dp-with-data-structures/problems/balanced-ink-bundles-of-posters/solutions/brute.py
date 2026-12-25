import sys


def main():
    data = sys.stdin.read().split()
    n, limit, s = int(data[0]), int(data[1]), data[2]
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        diff = 0
        for j in range(i - 1, -1, -1):
            diff += 1 if s[j] == "C" else -1
            if abs(diff) <= limit:
                ways[i] = (ways[i] + ways[j]) % 1000000007
    print(ways[n])


main()
