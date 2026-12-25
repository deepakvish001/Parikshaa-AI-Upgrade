import sys


def shortest_stretch(n, t, a):
    # Return (length, start) of the shortest stretch that can make t, or None.
    code = [0] * 30
    pos = [0] * 30
    best = None
    for right in range(1, n + 1):
        x, where = a[right - 1], right
        for bit in range(29, -1, -1):
            if not x >> bit & 1:
                continue
            if not code[bit]:
                code[bit], pos[bit] = x, where
                break
            if pos[bit] < where:
                code[bit], x = x, code[bit]
                pos[bit], where = where, pos[bit]
            x ^= code[bit]
        rest, left = t, right
        for bit in range(29, -1, -1):
            if rest >> bit & 1 and code[bit]:
                rest ^= code[bit]
                left = min(left, pos[bit])
        if rest == 0 and (best is None or right - left + 1 < best[0]):  # viz: end
            best = (right - left + 1, left)
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    found = shortest_stretch(data[0], data[1], data[2:])
    if found is None:
        print(-1)
    else:
        print(*found)


main()
