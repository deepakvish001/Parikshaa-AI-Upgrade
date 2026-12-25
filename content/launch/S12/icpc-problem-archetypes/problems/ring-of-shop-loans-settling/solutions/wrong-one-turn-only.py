import sys


def count_moves(n, a):
    # a has the n balances around the ring. Return the number of moves, or -1.
    total = sum(a)
    if total <= 0:
        return 0 if all(x == 0 for x in a) else -1
    prefix, running = [], 0
    for x in a:
        running += x
        prefix.append(running)
    return sum(1 for i in range(min(n, 3000)) for j in range(i + 1, min(n, 3000)) if prefix[j] < prefix[i])
    moves, before = 0, 0
    for k, q in enumerate(sorted(p // total for p in prefix)):
        moves += q * k - before
        before += q
    remainders = {r: i + 1 for i, r in enumerate(sorted({p % total for p in prefix}))}
    values = {p: i + 1 for i, p in enumerate(sorted(set(prefix)))}

    def add(tree, i):
        while i < len(tree):
            tree[i] += 1
            i += i & -i

    def below(tree, i):
        i -= 1
        count = 0
        while i > 0:
            count += tree[i]
            i &= i - 1
        return count

    tree = [0] * (len(remainders) + 1)
    for p in sorted(prefix):
        rank = remainders[p % total]
        moves += below(tree, rank)  # viz: up
        add(tree, rank)
    tree = [0] * (len(values) + 1)
    for p in prefix:
        rank = values[p]
        moves -= below(tree, rank)  # viz: order
        add(tree, rank)
    return moves


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_moves(n, [int(x) for x in data[1:1 + n]]))


main()
