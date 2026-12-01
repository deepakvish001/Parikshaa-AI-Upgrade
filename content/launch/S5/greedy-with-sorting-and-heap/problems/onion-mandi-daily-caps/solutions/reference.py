import heapq
import sys


def best_profit(price, cap):
    # Day i: buy or sell at most cap[i] bags at price[i]. Start and end with no stock worth anything.
    # A min-heap of tickets (price, bags). A ticket at price q means "a bag that could have been
    # bought at q". Selling today at p against the cheapest ticket earns p - q per bag.
    # Two kinds of tickets are pushed each day:
    #   (p, cap)  - today's own bags, which a later day may buy here and sell later;
    #   (p, sold) - undo tickets: a later, higher sale can take over today's sale, earning
    #               the extra (later - p) per bag, as if today had never sold those bags.
    tickets = []
    profit = 0
    for p, c in zip(price, cap):
        sold = 0
        while sold < c and tickets and tickets[0][0] < p:
            q, k = heapq.heappop(tickets)
            x = min(k, c - sold)
            profit += (p - q) * x  # viz: sell
            sold += x
            if k > x:
                heapq.heappush(tickets, (q, k - x))
        if sold > 0:
            heapq.heappush(tickets, (p, sold))  # viz: undo
        heapq.heappush(tickets, (p, c))
    return profit


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        price = [int(x) for x in data[pos:pos + n]]
        pos += n
        cap = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(best_profit(price, cap)))
    sys.stdout.write("\n".join(out) + "\n")


main()
