import sys


def cheapest_loop(cost, pairs):
    n = len(cost)
    order = sorted(range(n), key=lambda i: cost[i])
    price = [cost[i] for i in order]
    place = [0] * n
    for p, i in enumerate(order):
        place[i] = p
    near = [0] * n
    for u, v in pairs:
        near[place[u - 1]] |= 1 << place[v - 1]
        near[place[v - 1]] |= 1 << place[u - 1]
    best = -1
    for u, v in sorted(pairs, key=lambda e: cost[e[0] - 1] + cost[e[1] - 1]):
        if best >= 0:
            break
        x, y = place[u - 1], place[v - 1]
        both = near[x] & near[y]  # viz: wire
        if both:
            z = (both & -both).bit_length() - 1
            total = price[x] + price[y] + price[z]
            if best < 0 or total < best:
                best = total
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rest = data[2 + n:]
    print(cheapest_loop(data[2:2 + n], list(zip(rest[0:2 * m:2], rest[1:2 * m:2]))))


main()
