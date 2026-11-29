import sys


def times_needed(need, days):
    # How many recharges of `days` days cover `need` days: need / days rounded UP,
    # done with whole numbers only.
    return (need + days - 1) // days


def cheapest(prices, days, budget, need):
    best = -1  # -1 means "no plan fits the budget yet"
    for p in range(len(prices)):
        times = times_needed(need, days[p])
        cost = times * prices[p]  # viz: try
        if cost <= budget and (best == -1 or cost < best):
            best = cost  # viz: better
    return best


def main():
    data = sys.stdin.buffer.read().split()
    k, t = int(data[0]), int(data[1])
    prices = [int(data[2 + 2 * p]) for p in range(k)]
    days = [int(data[3 + 2 * p]) for p in range(k)]
    pos = 2 + 2 * k
    out = []
    for _ in range(t):
        budget, need = int(data[pos]), int(data[pos + 1])
        pos += 2
        best = cheapest(prices, days, budget, need)
        out.append(str(best) if best != -1 else "NONE")
    sys.stdout.write("\n".join(out) + "\n")


main()
