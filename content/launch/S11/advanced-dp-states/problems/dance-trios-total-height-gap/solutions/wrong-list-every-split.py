import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    h = data[2:]

    def go(left, used):
        if not left:
            return 1
        a = left[0]
        ways = 0
        for x in range(1, len(left)):
            for y in range(x + 1, len(left)):
                team = (h[a], h[left[x]], h[left[y]])
                cost = used + max(team) - min(team)
                if cost <= limit:
                    ways += go([left[z] for z in range(1, len(left)) if z != x and z != y], cost)
        return ways

    print(go(list(range(n)), 0) % 998244353)


main()
