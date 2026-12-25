import sys


def main():
    data = sys.stdin.read().split()
    n, k, s = int(data[0]), int(data[1]), data[2]
    start = 0
    for i in range(n):
        if s[i] == "1":
            start |= 1 << i
    masks = []
    for i in range(n):
        m = 0
        for j in range(k):
            m ^= 1 << ((i + j) % n)
        masks.append(m)
    state = [start] * (1 << n)
    best = -1
    if start == 0:
        best = 0
    for chosen in range(1, 1 << n):
        low = chosen & -chosen
        state[chosen] = state[chosen ^ low] ^ masks[low.bit_length() - 1]
        if state[chosen] == 0:
            count = bin(chosen).count("1")
            if best < 0 or count < best:
                best = count
    print(best)


main()
