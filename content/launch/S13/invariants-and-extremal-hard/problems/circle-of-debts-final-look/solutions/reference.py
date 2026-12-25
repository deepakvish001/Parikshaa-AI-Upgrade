import sys


def rising_pairs(values):
    # the number of pairs i < j with values[i] < values[j]
    rank = {v: i + 1 for i, v in enumerate(sorted(set(values)))}
    size = len(rank)
    tree = [0] * (size + 1)
    total = 0
    for v in values:
        at = rank[v]
        i = at - 1
        while i > 0:
            total += tree[i]
            i &= i - 1
        while at <= size:
            tree[at] += 1
            at += at & -at
    return total


def last_circle(a):
    # Return the number of moves and the list of the final numbers.
    n = len(a)
    prefix = []
    run = 0
    for v in a:
        run += v
        prefix.append(run)
    whole = run
    order = sorted(prefix)
    moves = rising_pairs([p % whole for p in order]) - rising_pairs(prefix)
    quotients = 0
    for i, p in enumerate(order):
        q = p // whole
        moves += q * (2 * i - n + 1)
        quotients += q
    rest = sorted(p % whole for p in prefix)
    final = []
    before = None
    for j in range(n + 1):
        t = j + quotients - 1
        value = rest[t % n] + t // n * whole
        if j:
            final.append(value - before)  # viz: card
        before = value
    return moves, final


def main():
    data = list(map(int, sys.stdin.read().split()))
    moves, final = last_circle(data[1:])
    print(moves)
    print(*final)


main()
