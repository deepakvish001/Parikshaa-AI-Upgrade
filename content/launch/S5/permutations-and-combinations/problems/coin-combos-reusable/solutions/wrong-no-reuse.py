import sys

sys.setrecursionlimit(10000)


def find_combos(coins, start, left, cur, lines):
    if left == 0:
        lines.append(" ".join(map(str, cur)))
        return 1
    ways = 0
    for i in range(start, len(coins)):
        c = coins[i]
        if c > left:
            break
        cur.append(c)
        # Wrong: moves on to i + 1, so every coin value can be used at most once
        # and combinations like 2 2 2 are never built.
        ways += find_combos(coins, i + 1, left - c, cur, lines)
        cur.pop()
    return ways


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    coins = sorted(int(x) for x in data[2:2 + m])
    lines = []
    count = find_combos(coins, 0, k, [], lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
