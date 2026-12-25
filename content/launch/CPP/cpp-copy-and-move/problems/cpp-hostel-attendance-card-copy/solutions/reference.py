import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    first = data[2:2 + n]
    cards = [(first[:], 0) for _ in range(5)]
    pos = 2 + n
    out = []
    for _ in range(q):
        kind = data[pos]
        i = data[pos + 1] - 1
        if kind == 1:
            p, v = data[pos + 2], data[pos + 3]
            slots, edits = cards[i]
            slots[p - 1] = v
            cards[i] = (slots, edits + 1)
            pos += 4
        elif kind == 2:
            j = data[pos + 2] - 1
            slots, edits = cards[i]
            cards[j] = (list(slots), edits)
            pos += 3
        else:
            p = data[pos + 2]
            slots, edits = cards[i]
            out.append(f"{slots[p - 1]} {sum(slots)} {edits}")
            pos += 3
    out.append(" ".join(str(sum(c[0])) for c in cards))
    print("\n".join(out))


main()
