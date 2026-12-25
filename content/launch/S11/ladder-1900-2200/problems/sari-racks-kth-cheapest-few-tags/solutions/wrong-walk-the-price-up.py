import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k = data[0], data[1]
    at = 2
    racks = []
    for _ in range(m):
        size = data[at]
        racks.append(data[at + 1:at + 1 + size])
        at += 1 + size
    head = [0] * m
    price = 0
    taken = 0
    while taken < k:
        price += 1
        for i in range(m):
            while head[i] < len(racks[i]) and racks[i][head[i]] == price:
                head[i] += 1
                taken += 1
    print(price)


main()
