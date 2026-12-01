import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # Selling on day `day` is best with the cheapest earlier day. Keep that day (the
    # first one with that price: strict <), and replace the best trade only when the
    # profit is strictly larger, so ties keep the earliest buy day and then sell day.
    low = int(data[1])
    low_day = 1
    best = 0
    buy = 0
    sell = 0
    for day in range(1, n + 1):
        p = int(data[day])
        gain = p - low                                                         # viz: day
        if gain > best:
            best = gain
            buy = low_day
            sell = day
        if p < low:
            low = p
            low_day = day
    out.append(f"{best} {buy} {sell}")                                         # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
