import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    pairs = set()
    for i in range(n):
        for j in heapq.nlargest(3, range(n), key=lambda j: a[i] ^ a[j]):
            if i != j:
                pairs.add((min(i, j), max(i, j)))
    values = sorted((a[i] ^ a[j] for i, j in pairs), reverse=True)
    print(sum(values[:k]))


import heapq

main()
