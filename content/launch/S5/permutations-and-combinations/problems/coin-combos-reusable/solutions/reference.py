import sys

sys.setrecursionlimit(10000)


def find_combos(coins, start, left, cur, lines):
    # Base case: nothing is left to pay, so cur is one finished combination.
    if left == 0:
        lines.append(" ".join(map(str, cur)))  # viz: leaf
        return 1
    ways = 0
    # Leap of faith: the call below lists every combination that starts with cur + [coin], in order.
    for i in range(start, len(coins)):
        c = coins[i]
        # coins is sorted, so every coin from here on is too big as well: stop the loop.
        if c > left:
            break  # viz: stop
        cur.append(c)  # viz: pick
        # The next call starts at i, not i + 1: the same coin may be used again.
        ways += find_combos(coins, i, left - c, cur, lines)
        # Backtrack: give the coin back.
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
