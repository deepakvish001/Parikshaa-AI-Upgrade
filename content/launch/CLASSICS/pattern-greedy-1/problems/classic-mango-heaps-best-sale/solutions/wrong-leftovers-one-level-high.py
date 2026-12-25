import sys


def most_money(heaps, k):
    # heaps: mangoes in each heap. Return the most money for exactly k sales.
    tall = sorted(heaps, reverse=True) + [0]
    money = 0
    for i in range(len(heaps)):
        count, high, low = i + 1, tall[i], tall[i + 1]
        block = count * (high - low)
        if block <= k:
            money += count * (high + low + 1) * (high - low) // 2  # viz: full
            k -= block
        else:
            full, rest = divmod(k, count)
            money += count * (2 * high - full + 1) * full // 2 + rest * (high - full + (1 if full else 0))  # viz: part
            break
    return money


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(most_money([int(x) for x in data[2:2 + n]], k))


main()
