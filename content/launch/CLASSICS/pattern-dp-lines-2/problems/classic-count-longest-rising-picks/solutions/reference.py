import sys


def count_charts(n, marks):
    mod = 1000000007
    length = [1] * n
    ways = [1] * n
    longest = 0
    for i in range(n):
        mark, best, total = marks[i], 1, 1
        for j in range(i):
            if marks[j] < mark:
                reach = length[j] + 1
                if reach > best:
                    best, total = reach, ways[j]
                elif reach == best:
                    total += ways[j]
        length[i], ways[i] = best, total % mod
        longest = max(longest, best)  # viz: end
    return sum(ways[i] for i in range(n) if length[i] == longest) % mod


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:]]
    print(count_charts(n, marks))


main()
