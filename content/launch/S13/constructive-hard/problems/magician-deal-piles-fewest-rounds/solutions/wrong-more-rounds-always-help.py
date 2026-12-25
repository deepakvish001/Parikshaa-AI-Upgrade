import sys


def deal_plan(n, p, deck):
    # Return a list of rounds; each round lists the spots (1..p) in dealing order.
    place = [0] * (n + 1)
    for i, card in enumerate(deck):
        place[card] = i
    k, codes = 0, 1
    while True:
        # cards v and v + 1 may share a code if k reversals leave v above v + 1
        code = [0] * (n + 1)
        for v in range(2, n + 1):
            split = (place[v] < place[v - 1]) == (k % 2 == 0)
            code[v] = code[v - 1] + split  # viz: code
        if codes > code[n]:
            break
        k += 1
        codes *= p
    def groups(q):
        c = [0] * (n + 1)
        for v in range(2, n + 1):
            c[v] = c[v - 1] + ((place[v] < place[v - 1]) == (q % 2 == 0))
        return c

    k = 0
    while p**k < n:
        k += 1
    while k and p**(k - 1) > groups(k - 1)[n]:
        k -= 1
    code = groups(k)
    rounds = []
    power = 1
    for r in range(1, k + 1):
        spots, piles = [], [[] for _ in range(p)]
        for card in deck:
            s = code[card] // power % p
            if (k - r) % 2:
                s = p - 1 - s
            spots.append(s + 1)
            piles[s].append(card)
        rounds.append(spots)
        deck = [card for pile in piles for card in reversed(pile)]
        power *= p
    return rounds


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rounds = deal_plan(data[0], data[1], data[2:])
    print(len(rounds))
    for spots in rounds:
        print(*spots)


main()
