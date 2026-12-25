import sys


def green_waves(lights, events):
    # lights: "R", "G" or "Y" of signals 1..n. events: tuples (1, t, l, r, k) or (2, t, l, r).
    # Return the answers of the questions.
    n = len(lights)
    size = 2
    while size < n + 2:
        size *= 2
    colour = [0] * size
    for i in range(n):
        colour[i + 1] = "RGY".index(lights[i])
    # step[i]: colour of i minus colour of i - 1. A signal is a "start" if this is not 0.
    step = [1] * size
    for i in range(2, n + 1):
        step[i] = (colour[i] - colour[i - 1]) % 3
    # starts of each colour in a block; waves = starts[1] * t - debt
    c0 = [0] * (2 * size)
    c1 = [0] * (2 * size)
    c2 = [0] * (2 * size)
    starts = (c0, c1, c2)
    debt = [0] * (2 * size)
    # waiting for the children: a turn, and what a start of each colour adds to the debt
    turn = [0] * (2 * size)
    d0 = [0] * (2 * size)
    d1 = [0] * (2 * size)
    d2 = [0] * (2 * size)
    own = [0] * size                # the same debt for "signal i is green", start or not
    for i in range(1, n + 1):
        if step[i]:
            starts[colour[i]][size + i] = 1
    for x in range(size - 1, 0, -1):
        c0[x] = c0[2 * x] + c0[2 * x + 1]
        c1[x] = c1[2 * x] + c1[2 * x + 1]
        c2[x] = c2[2 * x] + c2[2 * x + 1]
    height = size.bit_length() - 1

    def apply(x, k, a, b, c):
        p, q, r = c0[x], c1[x], c2[x]
        debt[x] += p * a + q * b + r * c
        if x >= size:
            i = x - size
            own[i] += (a, b, c)[colour[i]]
            colour[i] = (colour[i] + k) % 3
        s = turn[x]
        if s == 0:
            d0[x] += a
            d1[x] += b
            d2[x] += c
        elif s == 1:
            d0[x] += b
            d1[x] += c
            d2[x] += a
        else:
            d0[x] += c
            d1[x] += a
            d2[x] += b
        if k == 1:
            c0[x], c1[x], c2[x] = r, p, q
        elif k == 2:
            c0[x], c1[x], c2[x] = q, r, p
        turn[x] = (s + k) % 3

    def push_path(leaf):
        for h in range(height, 0, -1):
            x = leaf >> h
            k, a, b, c = turn[x], d0[x], d1[x], d2[x]
            if k or a or b or c:
                apply(2 * x, k, a, b, c)
                apply(2 * x + 1, k, a, b, c)
                turn[x] = d0[x] = d1[x] = d2[x] = 0

    def set_step(i, value, t):
        if (step[i] != 0) != (value != 0):
            change = 1 if value else -1
            x = size + i
            starts[colour[i]][x] += change
            if colour[i] == 1:
                debt[x] += change * t
        step[i] = value

    out = []
    for event in events:
        t, l, r = event[1:4]  # viz: event
        a, b = size + l, size + r + 1
        push_path(a)
        push_path(b)
        if event[0] == 1:
            k = event[4]
            if l > 1:
                set_step(l, (step[l] + k) % 3, t)
            if r < n:
                set_step(r + 1, (step[r + 1] - k) % 3, t)
            change = (t, -t, 0) if k == 1 else (0, -t, t)
            apply(a, k, *change)
            while a > 1:
                if a ^ b != 1 and a != b:
                    if not a & 1:
                        apply(a + 1, k, *change)
                    if b & 1:
                        apply(b - 1, k, *change)
                a >>= 1
                b >>= 1
                for x in ((a, b) if a != b else (a,)):
                    c0[x] = c0[2 * x] + c0[2 * x + 1]
                    c1[x] = c1[2 * x] + c1[2 * x + 1]
                    c2[x] = c2[2 * x] + c2[2 * x + 1]
                    debt[x] = debt[2 * x] + debt[2 * x + 1]
        else:
            green, late = int(colour[l] == 1), own[l]
            while a ^ b != 1:
                if not a & 1:
                    green += c1[a + 1]
                    late += debt[a + 1]
                if b & 1:
                    green += c1[b - 1]
                    late += debt[b - 1]
                a >>= 1
                b >>= 1
            out.append(green * t - late)
    return out


def main():
    data = sys.stdin.read().split()
    q, lights = int(data[1]), data[2]
    at = 3
    events = []
    for _ in range(q):
        size = 5 if data[at] == "1" else 4
        events.append(tuple(map(int, data[at:at + size])))
        at += size
    print("\n".join(map(str, green_waves(lights, events))))


main()
