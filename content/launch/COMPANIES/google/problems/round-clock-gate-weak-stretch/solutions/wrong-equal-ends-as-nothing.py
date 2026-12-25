import sys


def weak_stretch(m, k, shifts):
    # shifts is a list of (s, e). Return (first minute, length).
    events = [(m, 0)]
    for s, e in shifts:
        if s <= e:
            events.append((s, 1))
            events.append((e, -1))
        else:
            events.append((s, 1))
            events.append((m, -1))
            events.append((0, 1))
            events.append((e, -1))
    events.sort()
    weak = []
    guards = prev = 0
    for at, change in events:
        if at > prev and guards < k:  # viz: sweep
            if weak and weak[-1][1] == prev:
                weak[-1][1] = at
            else:
                weak.append([prev, at])
        prev = at
        guards += change
    if not weak:
        return -1, 0
    pieces = [(b - a, a) for a, b in weak]
    if len(weak) > 1 and weak[0][0] == 0 and weak[-1][1] == m:
        pieces[-1] = (pieces[-1][0] + pieces[0][0], pieces[-1][1])
        pieces.pop(0)
    length, start = min(pieces, key=lambda p: (-p[0], p[1]))
    return start, length


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, k, n = data[:3]
    shifts = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(*weak_stretch(m, k, shifts))


main()
