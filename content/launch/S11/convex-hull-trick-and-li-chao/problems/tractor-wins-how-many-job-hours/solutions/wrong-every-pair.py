import sys


def main():
    data = sys.stdin.read().split()
    n, hours = int(data[0]), int(data[1])
    fee = [int(x) for x in data[2::2]]
    rate = [int(x) for x in data[3::2]]
    won = []
    for i in range(n):
        lo, hi = 1, hours
        for j in range(n):
            if rate[j] < rate[i]:
                hi = min(hi, -((fee[i] - fee[j]) // (rate[i] - rate[j])) - 1)
            elif rate[j] > rate[i]:
                lo = max(lo, -((fee[j] - fee[i]) // (rate[j] - rate[i])))
            elif (fee[j], j) < (fee[i], i):
                hi = 0
        won.append(max(0, hi - lo + 1))
    print(*won)


main()
