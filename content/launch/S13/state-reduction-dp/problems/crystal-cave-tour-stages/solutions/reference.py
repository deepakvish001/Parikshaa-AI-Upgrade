import sys


def best_tour(n, crystal, sale):
    # crystal[1..n], sale[1..n]; index 0 is not used
    pairs = [[] for _ in range(4096)]  # pairs[number]: (end, lowest cut, highest cut) before the stage
    chain = []
    for i in range(1, n + 1):
        number = crystal[i]
        fresh = [(number, i - 1)]
        for old, high in chain:
            wider = old | crystal[i]
            if wider != number:
                pairs[number].append((i, high + 1, fresh[-1][1]))
                number = wider
                fresh.append((number, high))
        pairs[number].append((i, 0, fresh[-1][1]))
        chain = fresh
    best = [0] + [-1] * n  # best[i]: most money when a stage ends at i, numbers seen so far
    for row in pairs:
        block = -1
        for i, low, high in row:
            if low != block:
                block = at = low
                most = -1
            while at <= high:
                if best[at] > most:
                    most = best[at]
                at += 1
            if most >= 0:
                best[i] = max(best[i], most + sale[i])  # viz: end
    return best[n]


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n = data[0]
    print(best_tour(n, [0] + data[1:n + 1], [0] + data[n + 1:]))


main()
