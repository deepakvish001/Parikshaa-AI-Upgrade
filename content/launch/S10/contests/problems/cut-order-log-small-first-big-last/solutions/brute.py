import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    bill = data[1:]
    ways = [1] + [0] * len(bill)
    for i in range(len(bill)):
        low = high = bill[i]
        for j in range(i, -1, -1):
            low = min(low, bill[j])
            high = max(high, bill[j])
            if high > bill[i]:
                break
            if bill[j] == low:
                ways[i + 1] = (ways[i + 1] + ways[j]) % 1000000007
    print(ways[-1])


main()
