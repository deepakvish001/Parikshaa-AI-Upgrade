import sys


def main():
    n, k = map(int, sys.stdin.read().split())
    ways = {(0, 0): 1}
    for _ in range(n):
        new = {}
        for (streak, fails), c in ways.items():
            key = (0, fails)
            new[key] = (new.get(key, 0) + c) % 1000000007
            if streak < k:
                key = (streak + 1, fails + 1)
                new[key] = (new.get(key, 0) + c) % 1000000007
        ways = new
    print(sum(c * f * f for (s, f), c in ways.items()) % 1000000007)


main()
