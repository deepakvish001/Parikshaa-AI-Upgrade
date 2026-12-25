import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    start = [1 if ch == "D" else 0 for ch in data[2]]
    c = [int(x) for x in data[3:]]
    best = -1
    for mask in range(1 << n):
        state = start[:]
        cost = 0
        for i in range(n):
            if mask >> i & 1:
                state[i] ^= 1
                state[(i + k) % n] ^= 1
                cost += c[i]
        if not any(state) and (best < 0 or cost < best):
            best = cost
    print(best)


main()
