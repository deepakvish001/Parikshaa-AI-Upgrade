import sys


def most_props(full, card, k, budget):
    # Wrong: give the k cards to the k props with the cheapest card prices, decided once,
    # then buy the cheapest prices first. A card is wasted on a prop that is cheap anyway
    # (full 1, card 1) while an expensive prop that the card would make cheap pays full.
    n = len(full)
    order = sorted(range(n), key=lambda i: card[i])
    price = [card[i] for i in order[:k]] + [full[i] for i in order[k:]]
    price.sort()
    count = 0
    for x in price:
        if x > budget:
            break
        budget -= x
        count += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        full = [int(x) for x in data[pos:pos + 2 * n:2]]
        card = [int(x) for x in data[pos + 1:pos + 2 * n:2]]
        pos += 2 * n
        out.append(str(most_props(full, card, k, m)))
    sys.stdout.write("\n".join(out) + "\n")


main()
