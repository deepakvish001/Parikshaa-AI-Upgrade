import sys


def settle_cards(n, card):
    # card is a list of n numbers. Return (picks, final_row).
    total = []
    s = 0
    for x in card:
        s += x
        total.append(s)
    head = total[:-1]
    values = sorted(set(head) | {-p for p in head})
    rank = {v: i + 1 for i, v in enumerate(values)}
    tree = [0] * (len(values) + 1)

    def below(i):
        found = 0
        while i > 0:
            found += tree[i]
            i &= i - 1
        return found

    picks = 0
    for seen, p in enumerate(head):
        bigger = seen - below(rank[p])
        cancel = below(rank[-p] - 1)
        picks += bigger + cancel + (p < 0)  # viz: count
        i = rank[p]
        while i <= len(values):
            tree[i] += 1
            i += i & -i
    row = []
    before = 0
    for size in sorted(abs(p) for p in head):
        row.append(size - before)
        before = size
    row.append(total[-1] - before)
    return picks, row


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    picks, row = settle_cards(n, [int(x) for x in data[1:]])
    print(picks)
    print(*row)


main()
