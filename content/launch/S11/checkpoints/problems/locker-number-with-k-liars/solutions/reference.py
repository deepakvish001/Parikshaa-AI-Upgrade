import sys


def open_lockers(top, k, statements):
    # statements is a list of (t, x). Return (count, smallest).
    false = 0
    events = []
    for t, x in statements:
        if t == 1:
            false += 1
            events.append((x, -1))
        elif t == 2:
            events.append((x + 1, 1))
        else:
            events.append((x, 1))
            events.append((x + 1, -1))
    events.sort()
    events.append((top + 1, 0))
    total, first, start = 0, 0, 1
    for position, change in events:
        end = min(position, top + 1)
        if end > start:
            if false == k:  # viz: block
                total += end - start
                if first == 0:
                    first = start
            start = end
        false += change
    return total, first


def main():
    data = list(map(int, sys.stdin.read().split()))
    top, n, k = data[:3]
    statements = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(*open_lockers(top, k, statements))


main()
