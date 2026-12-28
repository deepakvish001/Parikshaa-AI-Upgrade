import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math


def small(v):
    return "%.2f" % v


def make_tape(n, k, kind):
    # value, a bound of the slopes and a bound of the second slopes of every node
    lines, val, one, two = [], [], [], []

    def leaf(v, slope):
        v = round(v, 2)
        lines.append("leaf " + small(v))
        val.append(v)
        one.append(slope)
        two.append(0.0)

    for _ in range(n):
        leaf(0.0 if kind == "zero" and rng.random() < 0.6 else rng.uniform(-2, 2), 1.0)
    turn = 0
    stop = max(n, k - 2 * n) if kind == "wide" else k
    while len(lines) < stop:
        last = len(lines) - 1
        if kind != "chain" and rng.random() < 0.08:
            leaf(rng.uniform(-2, 2), 0.0)
            continue
        done = False
        for _ in range(6):
            i = last if kind == "chain" or rng.random() < 0.5 else rng.randint(0, last)
            j = rng.randint(max(0, last - 5), last) if rng.random() < 0.5 else rng.randint(0, last)
            if kind == "chain" and rng.random() < 0.5:
                j, turn = turn % n, turn + 1
            op = rng.choice(["add", "add", "mul", "mul", "pow", "tanh", "exp"])
            x, g, h = val[i], one[i], two[i]
            if op == "add":
                v, a, b, text = x + val[j], g + one[j], h + two[j], "add %d %d" % (i, j)
            elif op == "mul":
                v, text = x * val[j], "mul %d %d" % (i, j)
                a = abs(x) * one[j] + abs(val[j]) * g
                b = abs(x) * two[j] + abs(val[j]) * h + 2 * g * one[j]
            elif op == "pow":
                p = rng.choice([0, 0, 1, 2, 3]) if kind == "zero" else rng.choice([0, 1, 2, 2, 3, 3, 4])
                v, text = x ** p, "pow %d %d" % (i, p)
                d = abs(p * x ** (p - 1)) if p else 0.0
                a, b = d * g, d * h + (abs(p * (p - 1) * x ** (p - 2)) if p > 1 else 0.0) * g * g
            elif op == "tanh":
                v, text = math.tanh(x), "tanh %d" % i
                a, b = (1 - v * v) * g, (1 - v * v) * (h + 2 * abs(v) * g * g)
            else:
                if x > 3:
                    continue
                v, text = math.exp(x), "exp %d" % i
                a, b = v * g, v * (h + g * g)
            if abs(v) <= 10 and a <= 100 and b <= 1000:
                done = True
                break
        if done:
            lines.append(text)
            val.append(v)
            one.append(a)
            two.append(b)
        elif len(lines) + 1 < stop:
            leaf(0.3, 0.0)
            lines.append("mul %d %d" % (last, last + 1))
            val.append(val[last] * 0.3)
            one.append(one[last] * 0.3)
            two.append(two[last] * 0.3)
        else:
            leaf(1.0, 0.0)
    if kind == "wide":
        # join all inputs (and the part above) in a flat tree, so that the last node feels every one of them
        queue = list(range(n)) + ([len(lines) - 1] if len(lines) > n else [])
        while len(queue) > 1:
            i, j = queue.pop(0), queue.pop(0)
            op = rng.choice(["add", "add", "mul"])
            x, y = val[i], val[j]
            v = x + y if op == "add" else x * y
            lines.append("%s %d %d" % (op, i, j))
            val.append(v)
            if abs(v) > 1.5:
                lines.append("tanh %d" % (len(lines) - 1))
                val.append(math.tanh(v))
            queue.append(len(lines) - 1)
    return lines


seed, t, n, m, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if t == 1 or kind == "chain":
        a, b, c = n, m, k
    else:
        a, b = rng.randint(1, n), rng.randint(1, m)
        if kind == "tie":
            b = a
        c = a + rng.randint(0, k)
    tape = make_tape(a, c, kind)
    c = len(tape)
    outs = [rng.randint(0, c - 1) if rng.random() < 0.3 else rng.randint(max(0, c - 1 - b), c - 1) for _ in range(b)]
    outs[-1] = c - 1
    out += ["%d %d %d" % (a, b, c)] + tape + [" ".join(map(str, outs))]
print("\n".join(out))
