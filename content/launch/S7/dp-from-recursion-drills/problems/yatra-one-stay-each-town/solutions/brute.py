import sys


def best(towns, i, money):
    if i == len(towns):
        return 0
    top = -1
    for k in range(3):
        cost, comfort = towns[i][2 * k], towns[i][2 * k + 1]
        if cost <= money:
            rest = best(towns, i + 1, money - cost)
            if rest >= 0:
                top = max(top, comfort + rest)
    return top


data = list(map(int, sys.stdin.read().split()))
towns = [data[2 + 6 * i:8 + 6 * i] for i in range(data[0])]
print(best(towns, 0, data[1]))
