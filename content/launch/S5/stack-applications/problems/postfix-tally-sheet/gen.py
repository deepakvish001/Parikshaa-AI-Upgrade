# Args: seed t klo khi [mode]. Prints t postfix expressions; each has an odd number of tokens
# k in klo..khi (k = 2m + 1: m + 1 numbers and m operators). Numbers are 0..10000.
# Every value on the stack stays within -10^18..10^18: an operator that would leave that range
# is swapped for one that stays inside (if a, b have the same sign a - b is safe, else a + b is).
# Modes: random (default); big (mostly '*', so values pass 2^31);
#        minus (mostly '-', so the order of the operands matters);
#        deep (all numbers first, then all operators: the stack grows to m + 1);
#        chain (number, then "number op" pairs: the stack never holds more than 2).
import random
import sys

args = sys.stdin.readline().split()
seed, t, klo, khi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LIM = 10**18


def pick_op():
    r = rng.random()
    if mode == "big":
        return "*" if r < 0.75 else rng.choice("+-")
    if mode == "minus":
        return "-" if r < 0.7 else rng.choice("+*")
    return rng.choice("+-*")


def apply(a, b, op):
    return a + b if op == "+" else a - b if op == "-" else a * b


def number():
    if mode == "big":
        return rng.randint(100, 10000)
    return rng.choice([rng.randint(0, 9), rng.randint(0, 100), rng.randint(0, 10000)])


def expression(k):
    m = (k - 1) // 2
    toks, st = [], []
    nums_left, ops_left = m + 1, m

    def push_num():
        nonlocal nums_left
        v = number()
        toks.append(str(v))
        st.append(v)
        nums_left -= 1

    def do_op():
        nonlocal ops_left
        b, a = st.pop(), st.pop()
        op = pick_op()
        if abs(apply(a, b, op)) > LIM:
            op = "-" if (a >= 0) == (b >= 0) else "+"
        toks.append(op)
        st.append(apply(a, b, op))
        ops_left -= 1

    if mode == "deep":
        for _ in range(m + 1):
            push_num()
        for _ in range(m):
            do_op()
    elif mode == "chain":
        push_num()
        for _ in range(m):
            push_num()
            do_op()
    else:
        while nums_left or ops_left:
            can_op = ops_left > 0 and len(st) >= 2
            if nums_left and (not can_op or rng.random() < 0.5):
                push_num()
            else:
                do_op()
    assert len(st) == 1
    return toks


print(t)
for _ in range(t):
    k = rng.randint(klo, khi)
    if k % 2 == 0:
        k -= 1 if k > klo else -1
    toks = expression(k)
    print(len(toks))
    print(" ".join(toks))
