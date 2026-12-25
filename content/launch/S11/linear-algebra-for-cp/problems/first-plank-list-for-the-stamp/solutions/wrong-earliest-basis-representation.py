import sys


def main():
    data = sys.stdin.read().split()
    n, target = int(data[0]), int(data[1])
    basis = {}
    for i in range(n):
        v, used = int(data[2 + i]), 0
        chain = []
        while v:
            b = v.bit_length() - 1
            if b not in basis:
                break
            v ^= basis[b][0]
            chain.append(b)
        if v:
            used = {i + 1}
            for b in chain:
                used ^= basis[b][1]
            basis[v.bit_length() - 1] = (v, used)
    chosen = set()
    while target:
        b = target.bit_length() - 1
        if b not in basis:
            print(-1)
            return
        target ^= basis[b][0]
        chosen ^= basis[b][1]
    print(len(chosen), *sorted(chosen))


main()
