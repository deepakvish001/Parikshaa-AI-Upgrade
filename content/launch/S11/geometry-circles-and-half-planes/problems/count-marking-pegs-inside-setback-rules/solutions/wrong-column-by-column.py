import sys


def floor_sum(n, m, a, b):
    # Sum of floor((a * i + b) / m) for i = 0 .. n - 1.
    total = 0
    while True:
        total += (a // m) * (n * (n - 1) // 2) + (b // m) * n
        a %= m
        b %= m
        top = a * n + b
        if top < m:
            return total
        n, b, m, a = top // m, top % m, a, m


def envelope(lines, low, high):
    # lines (p, q, d) mean (p * x + q) / d. Which line is the lowest, from which whole x.
    lines.sort(key=lambda t: (-t[0] / t[2], t[1] / t[2]))
    kept = []
    last = None
    for p, q, d in lines:
        if last is not None and p * last[1] == last[0] * d:
            continue
        last = (p, d)
        start = low
        while kept:
            top_p, top_q, top_d, since = kept[-1]
            k = top_p * d - p * top_d
            first = -((top_q * d - q * top_d) // k)
            if first <= since:
                kept.pop()
                continue
            start = first
            break
        if start <= high:
            kept.append((p, q, d, start))  # viz: line
    return kept


def count_pegs(side, rules):
    # side is W; rules is a list of (a, b, c). Return the number of legal points.
    low, high = -side, side
    ceilings = [(0, side, 1)]
    floors = [(0, side, 1)]
    for a, b, c in rules:
        if b > 0:
            ceilings.append((-a, c, b))
        elif b < 0:
            floors.append((-a, c, -b))
        elif a > 0:
            high = min(high, c // a)
        else:
            low = max(low, -(c // -a))
    if low > high:
        return 0
    up = envelope(ceilings, low, high)
    down = envelope(floors, low, high)
    total = 0
    x = low
    i = j = 0
    while x <= high:
        while i + 1 < len(up) and up[i + 1][3] <= x:
            i += 1
        while j + 1 < len(down) and down[j + 1][3] <= x:
            j += 1
        p, q, d, _ = up[i]
        r, s, e, _ = down[j]
        total += max(0, (p * x + q) // d + (r * x + s) // e + 1)
        x += 1
    while x <= high:
        end = high
        if i + 1 < len(up):
            end = min(end, up[i + 1][3] - 1)
        if j + 1 < len(down):
            end = min(end, down[j + 1][3] - 1)
        p, q, d, _ = up[i]
        r, s, e, _ = down[j]
        k = p * e + r * d
        m = -(q * e + s * d)
        left, right = x, end
        if k > 0:
            left = max(left, -((-m) // k))
        elif k < 0:
            right = min(right, m // k)
        elif m > 0:
            right = left - 1
        if left <= right:
            width = right - left + 1
            total += width + floor_sum(width, d, p, p * left + q) + floor_sum(width, e, r, r * left + s)  # viz: piece
        x = end + 1
        if i + 1 < len(up) and up[i + 1][3] == x:
            i += 1
        if j + 1 < len(down) and down[j + 1][3] == x:
            j += 1
    return total


def main():
    data = sys.stdin.read().split()
    n, side = int(data[0]), int(data[1])
    rules = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(n)]
    print(count_pegs(side, rules))


main()
