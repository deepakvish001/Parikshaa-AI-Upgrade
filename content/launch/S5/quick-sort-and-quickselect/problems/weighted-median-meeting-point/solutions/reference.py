import random
import sys

# A fixed seed keeps the dry run the same on every run. The tests are fixed in advance,
# so no test is built against this seed; on a judge with hacking, seed from the clock.
rng = random.Random(11)


def weighted_median(xs, ws):
    # Return the smallest house position p with 2 * (weight of houses at positions <= p) >= W.
    # Weighted quickselect: random pivot position, three-way split, keep the side with the answer.
    total_w = sum(ws)
    acc = 0  # weight of the houses already thrown away on the left
    while True:
        v = xs[rng.randrange(len(xs))]
        w_less = sum(w for x, w in zip(xs, ws) if x < v)
        w_equal = sum(w for x, w in zip(xs, ws) if x == v)
        if 2 * (acc + w_less) >= total_w:
            lx = [x for x, w in zip(xs, ws) if x < v]
            lw = [w for x, w in zip(xs, ws) if x < v]
            xs, ws = lx, lw  # viz: left
        elif 2 * (acc + w_less + w_equal) >= total_w:
            return v  # viz: found
        else:
            acc += w_less + w_equal
            rx = [x for x, w in zip(xs, ws) if x > v]
            rw = [w for x, w in zip(xs, ws) if x > v]
            xs, ws = rx, rw  # viz: right


def total_walk(xs, ws, p):
    # Return the sum of w * |x - p| over all houses. It can reach 2 * 10^18: Python ints are exact.
    total = 0
    for x, w in zip(xs, ws):
        total += w * abs(x - p)  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    xs = [int(data[1 + 2 * i]) for i in range(n)]
    ws = [int(data[2 + 2 * i]) for i in range(n)]
    p = weighted_median(xs, ws)
    print(p, total_walk(xs, ws, p))


main()
