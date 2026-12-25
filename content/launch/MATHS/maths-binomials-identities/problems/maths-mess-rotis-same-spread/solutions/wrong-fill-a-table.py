import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, total, c = data[:3]
    left = total - sum(data[3:])
    if left < 0 or left > n * c:
        print(0)
        return
    ways = [1] + [0] * left
    for _ in range(n):
        new = [0] * (left + 1)
        for have in range(left + 1):
            for extra in range(min(c, have) + 1):
                new[have] = (new[have] + ways[have - extra]) % 1000000007
        ways = new
    print(ways[left])


main()
