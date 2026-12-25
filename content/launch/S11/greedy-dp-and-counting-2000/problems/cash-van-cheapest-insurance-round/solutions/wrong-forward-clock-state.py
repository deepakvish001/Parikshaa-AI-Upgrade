import sys
from functools import cmp_to_key


def cheapest_premium(goal, a, t):
    # Return the smallest premium for serving at least goal lakh.
    last_first = cmp_to_key(lambda x, y: x[0] * y[1] - y[0] * x[1])
    stops = sorted(zip(a, t), key=last_first)
    inf = 1 << 60
    state = {0: (0, 0)}
    for money, minutes in stops[::-1]:
        for m, (paid, clock) in list(state.items()):
            new = (paid + money * (clock + minutes), clock + minutes)
            if m + money not in state or new < state[m + money]:
                state[m + money] = new
    return min(paid for m, (paid, clock) in state.items() if m >= goal)
    cost = [0]
    total = 0
    for money, minutes in stops:
        total += money
        cost.extend([inf] * money)
        front = [inf] * money + [cost[m - money] + minutes * m for m in range(money, total + 1)]
        cost = list(map(min, cost, front))  # viz: add
    return min(cost[goal:])


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(cheapest_premium(data[1], data[2::2], data[3::2]))


main()
