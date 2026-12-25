# Args: seed t total mode. Prints t expressions whose lengths add up to about total (never above 200000).
# Modes:
#   random  numbers, + - *, brackets and unary minus mixed (default)
#   flat    no brackets: long chains like 7-3-2*-5+8 (left to right order and unary minus after '*')
#   unary   many unary minus signs: after '*', after '-', after '(' and in chains like --4
#   big     9-digit numbers and many '*' (values must be taken mod 10^9 + 7 at every step)
#   deep    each expression is one deep chain of brackets: -(1+(2*-(3-(4...))))
#   pairs   each expression is many small bracket pairs side by side: (12-5)*(3+4)-(8*-2)...
#   close   small brackets followed by "-": (3)-4, so a minus after ")" must be binary
#   minus   runs of many minus signs: 5----3, -(---2), where an odd or even count decides the sign
# The output is built with a loop, never by recursion, so deep expressions are safe to make.
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
total = min(total, 200000)


def number():
    if mode == "big":
        return str(rng.randint(100000000, 999999999))
    r = rng.random()
    if r < 0.15:
        return "0"
    if r < 0.6:
        return str(rng.randint(1, 9))
    if r < 0.9:
        return str(rng.randint(10, 999))
    return str(rng.randint(1000, 999999999))


def binop():
    if mode == "big":
        return rng.choice("**+-")
    if mode == "flat":
        return rng.choice("+--*")
    return rng.choice("+-*")


def make_random(target):
    # A grammar walk with two states: 'operand' (a number, '(' or unary '-' comes next) and 'after'.
    p_open = {"random": 0.3, "flat": 0.0, "unary": 0.15, "big": 0.1}[mode]
    p_unary = {"random": 0.15, "flat": 0.2, "unary": 0.5, "big": 0.05}[mode]
    p_close = 0.35
    out, depth, state = [], 0, "operand"
    length = 0
    while True:
        if state == "operand":
            r = rng.random()
            if length < target and r < p_open:
                out.append("(")
                depth += 1
            elif length < target and r < p_open + p_unary:
                out.append("-")
            else:
                out.append(number())
                state = "after"
        else:
            if length >= target:
                break
            if depth > 0 and rng.random() < p_close:
                out.append(")")
                depth -= 1
            else:
                out.append(binop())
                state = "operand"
        length += len(out[-1])
    out.append(")" * depth)
    return "".join(out)


def make_deep(target):
    # -(a+(b*-(c-(d ... )))) : one long chain, every level opens one more bracket.
    parts, length, level = [], 0, 0
    while length + 12 < target:
        piece = rng.choice(["-(", "(", "-("]) if level == 0 else number() + rng.choice("+-*") + rng.choice(["(", "-(", "("])
        parts.append(piece)
        length += len(piece) + 1
        level += 1
    parts.append(number())
    parts.append(")" * level)
    return "".join(parts)


def make_pairs(target):
    parts, length = [], 0
    while True:
        inner = number() + rng.choice("+-*") + rng.choice(["", "-"]) + number()
        piece = rng.choice(["", "-"]) + "(" + inner + ")"
        parts.append(piece)
        length += len(piece) + 1
        if length + 20 > target:
            break
        parts.append(rng.choice("+-*"))
    return "".join(parts)


def make_close(target):
    parts, length = [], 0
    while True:
        piece = "(" + number() + rng.choice(["", "+" + number(), "*" + number()]) + ")"
        parts.append(piece)
        length += len(piece) + 1
        if length + 30 > target:
            break
        parts.append(rng.choice(["-", "-", "-", "+", "*"]))
    return "".join(parts)


def make_minus(target):
    parts, length = [], 0
    while True:
        piece = "-" * rng.randint(0, 6) + number()
        if rng.random() < 0.2:
            piece = "-" * rng.randint(1, 3) + "(" + piece + ")"
        parts.append(piece)
        length += len(piece) + 1
        if length + 30 > target:
            break
        parts.append(rng.choice("+-*"))
    return "".join(parts)


lines = [str(t)]
each = max(1, total // t)
used = 0
for q in range(t):
    target = max(1, min(each, 200000 - used - (t - q - 1) * 30))
    limit = target
    while True:
        if mode == "deep":
            e = make_deep(target)
        elif mode == "close":
            e = make_close(target)
        elif mode == "minus":
            e = make_minus(target)
        elif mode == "pairs":
            e = make_pairs(target)
        else:
            e = make_random(target)
        if len(e) <= limit:
            break
        target = max(1, target * 9 // 10)  # too long (closing brackets or a long last number): try shorter
    used += len(e)
    lines.append(e)
print("\n".join(lines))
