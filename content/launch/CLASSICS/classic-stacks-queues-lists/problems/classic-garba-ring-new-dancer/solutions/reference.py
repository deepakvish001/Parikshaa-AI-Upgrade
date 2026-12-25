import sys


def join_ring(n, val, after, start, x):
    # val and after use dancers 1..n. Return the numbers of the new ring from start.
    ring = []
    node = start
    for _ in range(n):
        ring.append(val[node])
        node = after[node]
    place = 1
    for i in range(n):
        a, b = ring[i], ring[(i + 1) % n]
        fits = a <= x <= b or (a > b and (x >= a or x <= b))  # viz: check
        if fits:
            place = i + 1
            break
    ring.insert(place, x)
    return ring


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start, x = data[0], data[1], data[2]
    val = [0] + data[3:3 + n]
    after = [0] + data[3 + n:3 + 2 * n]
    print(*join_ring(n, val, after, start, x))


main()
