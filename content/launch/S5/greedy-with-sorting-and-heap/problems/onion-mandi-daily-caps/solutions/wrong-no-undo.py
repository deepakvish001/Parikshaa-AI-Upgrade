import heapq
import sys


def best_profit(price, cap):
    # Wrong: sells today against the cheapest earlier prices, but a sale is final.
    # No undo ticket is pushed, so when a much higher price comes later, the bags
    # already sold at a middle price cannot be moved to that better day.
    tickets = []
    profit = 0
    for p, c in zip(price, cap):
        sold = 0
        while sold < c and tickets and tickets[0][0] < p:
            q, k = heapq.heappop(tickets)
            x = min(k, c - sold)
            profit += (p - q) * x
            sold += x
            if k > x:
                heapq.heappush(tickets, (q, k - x))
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
