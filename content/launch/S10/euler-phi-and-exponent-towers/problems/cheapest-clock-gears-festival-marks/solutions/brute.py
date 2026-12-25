import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, n, m = data[0], data[1], data[2]
    gears = data[3:3 + n]
    price = data[3 + n:3 + 2 * n]
    targets = set(data[3 + 2 * n:])
    best = -1
    for chosen in range(1 << n):
        used = [gears[i] for i in range(n) if chosen >> i & 1]
        cost = sum(price[i] for i in range(n) if chosen >> i & 1)
        if best >= 0 and cost >= best:
            continue
        seen = {1}
        todo = [1]
        while todo:
            v = todo.pop()
            for g in used:
                w = v * g % p
                if w not in seen:
                    seen.add(w)
                    todo.append(w)
        if targets <= seen:
            best = cost
    print(best)


main()
