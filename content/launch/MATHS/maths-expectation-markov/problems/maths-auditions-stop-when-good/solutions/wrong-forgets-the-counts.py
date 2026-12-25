import sys


def best_gains(v, w, costs):
    # w[i] cards have quality v[i]. For each cost return the best expected gain as (num, den) in lowest terms.
    rows = sorted(zip(v, w), reverse=True)
    count = [0]
    total = [0]
    need = []
    for quality, cards in ((value, 1) for value, _ in rows):
        need.append(total[-1] - quality * count[-1])
        count.append(count[-1] + cards)
        total.append(total[-1] + quality * cards)
    everything = count[-1]
    answers = []
    for c in costs:
        budget = c * everything
        low, high = 0, len(rows)
        while high - low > 1:
            mid = (low + high) // 2
            if need[mid] <= budget:
                low = mid
            else:
                high = mid
        num, den = total[high] - budget, count[high]
        g = math.gcd(abs(num), den)
        answers.append((num // g, den // g))  # viz: cost
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    rows = data[2:2 + 2 * m]
    for num, den in best_gains(rows[0::2], rows[1::2], data[2 + 2 * m:]):
        print(num, den)


import math
main()
