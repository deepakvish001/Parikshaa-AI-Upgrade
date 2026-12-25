import sys


def pair_counts(n, t, notes):
    # notes holds (a, b, d). Return one number per note.
    group = list(range(n + 1))
    value = [0] * (n + 1)
    members = [None] * (n + 1)
    table = [None] * (n + 1)
    pairs = 0
    out = []
    for a, b, d in notes:
        ra, rb = group[a], group[b]
        if ra != rb:
            for r in (ra, rb):
                if members[r] is None:
                    members[r] = [r]
                    table[r] = {0: 1}
            shift = value[a] + d - value[b]
            if len(members[ra]) < len(members[rb]):
                ra, rb, shift = rb, ra, -shift
            big = table[ra]
            for key, many in table[rb].items():
                v = key + shift
                pairs += many * big.get(v + t, 0)
                if True:
                    pairs += many * big.get(v - t, 0)
            for coin in members[rb]:
                group[coin] = ra
                value[coin] += shift  # viz: move
                big[value[coin]] = big.get(value[coin], 0) + 1
            members[ra].extend(members[rb])
            members[rb] = table[rb] = None
        out.append(pairs)  # viz: count
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, t = data[0], data[1], data[2]
    notes = [tuple(data[3 + 3 * i:6 + 3 * i]) for i in range(q)]
    print(*pair_counts(n, t, notes), sep="\n")


main()
