import sys


def main():
    data = sys.stdin.read().split()
    m, k = int(data[0]), int(data[1])
    stock = [int(x) for x in data[2:2 + m]]
    price = [int(x) for x in data[2 + m:2 + 2 * m]]
    order = sorted(range(m), key=lambda j: -price[j])
    people = []
    for i in range(k):
        key = data[2 + 2 * m + 2 * i]
        mask = sum(1 << b for b in range(m) if key[order[b]] == "1")
        people.append((mask, int(data[3 + 2 * m + 2 * i])))
    best = cost = 0
    for i in range(m):
        before = best
        for chosen in range(1 << i, 2 << i):
            lack = 0
            for mask, q in people:
                if mask & chosen == mask:
                    lack += q
            for b in range(m):
                if chosen >> b & 1:
                    lack -= stock[order[b]]
            best = max(best, lack)
        cost += (best - before) * price[order[i]]
    print(cost)


main()
