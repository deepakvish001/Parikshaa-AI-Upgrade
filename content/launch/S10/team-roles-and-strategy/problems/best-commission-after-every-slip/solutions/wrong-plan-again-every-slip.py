import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    lots = list(zip(data[1::2], data[2::2]))
    for seen in range(1, data[0] + 1):
        best = 0
        for mask in range(1 << seen):
            picked = [lots[i] for i in range(seen) if mask >> i & 1]
            dues = sorted(x[0] for x in picked)
            if all(due >= k + 1 for k, due in enumerate(dues)):
                best = max(best, sum(x[1] for x in picked))
        print(best)


main()
