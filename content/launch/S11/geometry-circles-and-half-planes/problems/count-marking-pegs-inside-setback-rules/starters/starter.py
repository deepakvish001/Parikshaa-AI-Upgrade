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
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
