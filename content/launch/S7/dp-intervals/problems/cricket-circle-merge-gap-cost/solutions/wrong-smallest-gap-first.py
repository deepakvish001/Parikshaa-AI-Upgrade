import sys


def main():
    data = sys.stdin.read().split()
    ring = [int(x) for x in data[1:]]
    total = 0
    while len(ring) > 1:
        m = len(ring)
        i = min(range(m), key=lambda x: abs(ring[x] - ring[(x + 1) % m]))
        j = (i + 1) % m
        total += abs(ring[i] - ring[j])
        ring[i] += ring[j]
        del ring[j]
    print(total)


main()
