import sys

sys.setrecursionlimit(10000)


def list_thalis(prices, i, cur, total, budget, lines):
    # Base case: every dish is decided, so cur is one finished thali.
    if i == len(prices):
        lines.append(" ".join([str(len(cur))] + [str(x) for x in cur]))
        fits = 1 if total <= budget else 0  # viz: leaf
        return fits
    # Leap of faith: each call lists every thali of dishes i + 1 .. n - 1 after cur, in order.
    # 1. Skip dish i first.
    skip = list_thalis(prices, i + 1, cur, total, budget, lines)
    # 2. Then take dish i.
    cur.append(prices[i])  # viz: take
    take = list_thalis(prices, i + 1, cur, total + prices[i], budget, lines)
    # Backtrack: undo the take, so the caller gets cur back as it gave it.
    cur.pop()
    both = skip + take  # viz: back
    return both


def main():
    data = sys.stdin.read().split()
    n, budget = int(data[0]), int(data[1])
    prices = [int(x) for x in data[2:2 + n]]
    lines = []
    count = list_thalis(prices, 0, [], 0, budget, lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
