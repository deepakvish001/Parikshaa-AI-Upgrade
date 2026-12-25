import sys


def strongest(n, lift, weight):
    best = 0
    for i in range(1, n):
        mine = lift[i] * weight[best]  # viz: cross
        theirs = lift[best] * weight[i]
        if mine > theirs or (mine == theirs and weight[i] < weight[best]):
            best = i
    return best + 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    lift = [int(x) for x in data[1:n + 1]]
    weight = [int(x) for x in data[n + 1:2 * n + 1]]
    print(strongest(n, lift, weight))


main()
