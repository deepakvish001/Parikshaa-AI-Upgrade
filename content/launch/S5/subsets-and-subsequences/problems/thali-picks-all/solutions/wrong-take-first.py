import sys

sys.setrecursionlimit(10000)


def list_thalis(prices, i, cur, total, budget, lines):
    if i == len(prices):
        lines.append(" ".join([str(len(cur))] + [str(x) for x in cur]))
        return 1 if total <= budget else 0
    # Wrong: takes dish i first and skips it second, so the full thali comes first
    # and the empty one last: the reverse of the order the statement asks for.
    cur.append(prices[i])
    take = list_thalis(prices, i + 1, cur, total + prices[i], budget, lines)
    cur.pop()
    skip = list_thalis(prices, i + 1, cur, total, budget, lines)
    return take + skip


def main():
    data = sys.stdin.read().split()
    n, budget = int(data[0]), int(data[1])
    prices = [int(x) for x in data[2:2 + n]]
    lines = []
    count = list_thalis(prices, 0, [], 0, budget, lines)
    lines.append(str(count))
    sys.stdout.write("\n".join(lines) + "\n")


main()
