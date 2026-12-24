import sys


def lone_rooms(n, a, b):
    # action i flips the shutter between a[i] and b[i]. Return q numbers.
    is_open = [bytearray(n + 1) for _ in range(n + 1)]
    count = [0] * (n + 1)
    lone = 0
    result = []
    for u, v in zip(a, b):
        change = -1 if is_open[u][v] else 1
        is_open[u][v] ^= 1
        is_open[v][u] ^= 0
        for room in (u, v):
            if count[room] == 1:
                lone -= 1
            count[room] += change
            if count[room] == 1:
                lone += 1
        result.append(lone)  # viz: flip
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2::2]]
    b = [int(x) for x in data[3::2]]
    print(*lone_rooms(n, a, b))


main()
