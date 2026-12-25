import sys


def main():
    data = sys.stdin.read().split()
    n, w, lo, hi = map(int, data[:4])
    v = [int(x) for x in data[4:]]
    bits = []
    for i in range(n):
        last = sum(bits[max(0, i - w + 1):i])
        need = i >= w - 1 and last < lo
        bits.append(1 if need or (v[i] > 0 and last < hi) else 0)
    print(sum(x for x, b in zip(v, bits) if b))


main()
