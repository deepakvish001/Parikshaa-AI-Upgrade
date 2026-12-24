import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    store = data[2:2 + n]
    out = []
    for need in data[2 + n:]:
        best = -1
        for i in range(len(store)):
            if store[i] >= need and (best < 0 or store[i] < store[best]):
                best = i
        if best < 0:
            out.append(-1)
        else:
            out.append(store[best])
            store[best] -= need
    print(*out)


main()
