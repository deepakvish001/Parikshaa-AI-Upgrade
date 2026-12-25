import sys


def fastest_trip(cap, start, up, down, loads):
    # loads is a list of (a, b, w). Return the smallest time.
    k = len(loads)
    place = [start]
    for a, b, w in loads:
        place += [a, b]
    cost = [[(y - x) * up if y > x else (x - y) * down for y in place] for x in place]
    power = [3**i for i in range(k)]
    dp = [[-1] * len(place) for _ in range(3**k)]
    dp[0][0] = 0
    for code in range(3**k):
        digits = [code // p % 3 for p in power]
        here = dp[code]
        weight = sum(loads[i][2] for i in range(k) if digits[i] == 1)  # viz: state
        moves = [(dp[code + power[i]], 2 * i + 1 + d) for i, d in enumerate(digits)
                 if d == 1 or (d == 0 and weight + loads[i][2] <= cap)]
        for at, time in enumerate(here):
            if time < 0:
                continue
            for row, to in moves:
                total = time + cost[at][to]
                if row[to] < 0 or total < row[to]:
                    row[to] = total
    return min(t for t in dp[-1] if t >= 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, cap, start, up, down = data[:5]
    loads = [data[5 + 3 * i : 8 + 3 * i] for i in range(k)]
    print(fastest_trip(cap, start, up, down, loads))


main()
