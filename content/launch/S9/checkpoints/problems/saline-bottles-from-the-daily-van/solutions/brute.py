import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left, cost = [], 0
    for i in range(n):
        need, stock, price = map(int, data[1 + 3 * i:4 + 3 * i])
        left.append([price, stock])
        for _ in range(need):
            best = None
            for van in left:
                if van[1] > 0 and (best is None or van[0] < best[0]):
                    best = van
            if best is None:
                print(-1)
                return
            best[1] -= 1
            cost += best[0]
    print(cost)


main()
