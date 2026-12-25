import sys


def count_lucky(n, k):
    # Count tickets 1..n from which a positive multiple of k can be kept.
    full = (1 << k) - 1
    ids = {0: 0}
    masks = [0]
    moves = []
    i = 0
    while i < len(masks):
        mask = masks[i]
        tens = 0
        for r in range(k):
            if mask >> r & 1:
                tens |= 1 << (10 * r % k)
        row = []
        for d in range(10):
            shift = d % k
            grown = mask | (((tens << shift) | (tens >> (k - shift))) & full)
            if d and not mask:
                grown |= 1 << shift
            if grown & 1:
                row.append(-1)
                continue
            if grown not in ids:
                ids[grown] = len(masks)
                masks.append(grown)
            row.append(ids[grown])
        moves.append(row)
        i += 1
    loose = {}
    tight = 0
    for ch in str(n):
        after = {}
        for state, ways in loose.items():
            for to in moves[state]:
                if to >= 0:
                    after[to] = after.get(to, 0) + ways
        if tight >= 0:
            for d in range(int(ch)):
                to = moves[tight][d]
                if to >= 0:
                    after[to] = after.get(to, 0) + 1
            tight = moves[tight][int(ch)]
        loose = after  # viz: digit
    losers = sum(loose.values()) + (1 if tight >= 0 else 0)
    return n + 1 - losers


def main():
    n, k = map(int, sys.stdin.read().split())
    print(count_lucky(n, k))


main()
