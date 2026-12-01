import heapq
import sys


def most_props(full, card, k, budget):
    # Prop i costs full[i], or card[i] with one of the k discount cards (one card per prop).
    # Buy as many different props as possible within the budget.
    # Each step buys the cheapest NEXT prop, choosing between:
    #   A) the cheapest prop not yet bought, at full price;
    #   B) the prop with the cheapest card price, plus the cost of freeing a card:
    #      0 while a card is still unused, else (full - card) of a prop that holds a card,
    #      which then pays full price instead (the regret).
    n = len(full)
    bought = [False] * n
    by_full = [(full[i], i) for i in range(n)]
    by_card = [(card[i], i) for i in range(n)]
    heapq.heapify(by_full)
    heapq.heapify(by_card)
    free_card = [0] * k  # min-heap: cost of getting a card (0 = unused card)
    count = 0
    while True:
        while by_full and bought[by_full[0][1]]:
            heapq.heappop(by_full)
        while by_card and bought[by_card[0][1]]:
            heapq.heappop(by_card)
        if not by_full:
            break
        full_cost = by_full[0][0]
        card_cost = by_card[0][0] + free_card[0] if free_card else None
        if card_cost is not None and card_cost < full_cost:
            if card_cost > budget:
                break
            budget -= card_cost
            price, i = heapq.heappop(by_card)
            swap = heapq.heapreplace(free_card, full[i] - card[i])  # viz: card
            bought[i] = True
        else:
            if full_cost > budget:
                break
            budget -= full_cost
            price, i = heapq.heappop(by_full)
            bought[i] = True  # viz: full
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
