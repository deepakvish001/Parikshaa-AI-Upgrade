import sys


def hub_runs(load, events):
    # events: (1, i, x) load of line i becomes x, (2, s, 0) trial from capacity s.
    values = sorted(set(load) | {b for t, a, b in events if t == 1})
    size = 1
    while size <= len(values):
        size *= 2
    total = [0] * (2 * size)
    count = [0] * (2 * size)
    now = list(load)

    def put(value, sign):
        node = size + bisect_left(values, value)
        while node:
            total[node] += sign * value
            count[node] += sign
            node //= 2

    for value in load:
        put(value, 1)
    answers = []
    for t, a, b in events:
        if t == 1:
            put(now[a - 1], -1)
            put(b, 1)
            now[a - 1] = b
            continue
        capacity = a
        while True:
            lo, hi = size, size + bisect_right(values, capacity)
            have = lines = 0
            while lo < hi:
                if hi & 1:
                    hi -= 1
                    have += total[hi]
                    lines += count[hi]
                lo //= 2
                hi //= 2
            if a + have == capacity:  # viz: jump
                break
            capacity = a + have
        answers.append((capacity, lines))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    load = data[2:2 + n]
    rest = data[2 + n:]
    events = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    for capacity, lines in hub_runs(load, events):
        print(capacity, lines)


from bisect import bisect_left, bisect_right
main()
