import sys


def pick_cards(weights, orders):
    # orders is a list of (l, r, d). Return the list of card numbers (or -1).
    total = [0]
    for w in weights:
        total.append(total[-1] + w)
    answers = []
    for l, r, d in orders:
        size = total[r] - total[l - 1]
        if size == 0:
            answers.append(-1)
            continue
        position = total[l - 1] + d % size
        lo, hi = l, r
        while lo < hi:
            mid = (lo + hi) // 2  # viz: halve
            if total[mid] >= position:
                hi = mid
            else:
                lo = mid + 1
        answers.append(lo)
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    weights = data[2:2 + n]
    rest = data[2 + n:]
    orders = [(rest[3 * i], rest[3 * i + 1], rest[3 * i + 2]) for i in range(q)]
    print("\n".join(map(str, pick_cards(weights, orders))))


main()
