import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, w, d, c, h = data[:5]
    people = data[5:5 + n]
    at = 5 + n
    minutes = [data[at + 3 * j:at + 3 * j + 3] for j in range(w)] * d
    at += 3 * w
    for i in range(c * h):
        p, s, e = data[at + i // h * 3:at + i // h * 3 + 3]
        p += i % h
        queue = people[p - 1]
        empty = 0
        for j in range(e):
            l, r, v = minutes[j]
            if l <= p <= r:
                queue = max(0, queue + v)
            if queue == 0 and j >= s - 1:
                empty += 1
        print(empty)


main()
