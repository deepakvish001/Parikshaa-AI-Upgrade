import sys


def main():
    n, k, d = map(int, sys.stdin.read().split())

    def go(plan, used):
        if used > k:
            return 0
        if len(plan) == n:
            return 1 if used == k else 0
        total = 0
        recent = plan[max(0, len(plan) - d + 1):]
        for g in range(1, used + 2):
            if g not in recent:
                total += go(plan + [g], max(used, g))
        return total

    print(go([], 0) % 1000000007)


main()
