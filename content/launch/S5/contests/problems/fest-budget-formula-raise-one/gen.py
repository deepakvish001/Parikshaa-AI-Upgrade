import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
LIMIT = 10**18
CAP = 10**13


def build(leaves, numbers, times):
    items = [(x, x, None) for x in numbers]
    while len(items) > 1:
        out = []
        i = 0
        while i < len(items):
            if i + 1 < len(items) and (rng.random() < 0.6 or len(items) == 2):
                a, b = items[i], items[i + 1]
                if rng.random() < times and a[0] * b[0] <= CAP:
                    out.append((a[0] * b[0], "*", (a, b)))
                else:
                    out.append((a[0] + b[0], "+", (a, b)))
                i += 2
            else:
                out.append(items[i])
                i += 1
        items = out
    return items[0]


def render(root, extra):
    out = []
    stack = [(root, 0)]
    while stack:
        item, need_brackets = stack.pop()
        if isinstance(item, str):
            out.append(item)
            continue
        if item[2] is None:
            text = str(item[0])
            if rng.random() < extra:
                text = "(" + text + ")"
            out.append(text)
            continue
        op, (a, b) = item[1], item[2]
        wrap = (need_brackets and op == "+") or rng.random() < extra
        if wrap:
            stack.append((")", 0))
        star = 1 if op == "*" else 0
        stack.append((b, star))
        stack.append((op, 0))
        stack.append((a, star))
        if wrap:
            stack.append(("(", 0))
    return "".join(out)


if kind == "small":
    s = render(build(size, [rng.randint(1, 5) for _ in range(size)], 0.5), 0.1)
elif kind == "ones":
    s = render(build(size, [rng.choice([1, 1, 1, 2]) for _ in range(size)], 0.5), 0.05)
elif kind == "mixed":
    s = render(build(size, [rng.choice([rng.randint(1, 9), rng.randint(1, 1000), 10**9]) for _ in range(size)], 0.45), 0.05)
elif kind == "products":
    s = render(build(size, [rng.randint(1, 3) for _ in range(size)], 0.9), 0.02)
elif kind == "sum":
    s = "+".join(str(rng.randint(1, 10**9)) for _ in range(size))
elif kind == "bigprod":
    nums = ["1"] * size
    spots = rng.sample(range(size), min(size, 4))
    for i, x in zip(spots, [999999, 1000000, 999983, 1]):
        nums[i] = str(x)
    s = "*".join(nums)
elif kind == "leftdeep":
    parts = []
    value = 1
    for i in range(size):
        if value < 10**17 and rng.random() < 0.003:
            parts.append("*2)")
            value *= 2
        else:
            parts.append("+1)")
            value += 1
    s = "(" * size + "1" + "".join(parts)
elif kind == "rightdeep":
    s = "1+(" * size + "7" + ")" * size
elif kind == "nest":
    s = "(" * size + "5" + ")" * size + "*3+4"
elif kind == "huge":
    k = max(1, size)
    a = rng.choice(["1000000000*1000000000", "999999999*999999999+1", "1*999999999999999*1", "1000000*(1000000*(999999+1))"])
    if a.startswith("1*9"):
        a = "1*999999999*999999999*1"
    s = a + "".join("*1" for _ in range(k))
elif kind == "bracketsum":
    inner = "+".join(str(rng.randint(1, 9)) for _ in range(size))
    s = "(" + inner + ")*" + str(rng.randint(10**6, 10**8)) + "+" + str(1) + "*" + str(rng.randint(2, 100))
print(s)
