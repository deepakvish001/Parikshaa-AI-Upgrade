import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    flights = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    heights = sorted({h for pair in flights for h in pair})
    cost = {h: 0 for h in heights if flights[0][0] <= h <= flights[0][1]}
    for low, high in flights[1:]:
        new = {}
        for h in heights:
            if low <= h <= high:
                new[h] = min(cost[g] + abs(g - h) for g in cost)
        cost = new
    print(min(cost.values()))


main()
