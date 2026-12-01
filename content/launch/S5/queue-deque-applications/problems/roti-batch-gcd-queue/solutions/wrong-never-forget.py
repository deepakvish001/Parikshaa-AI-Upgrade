import sys
from math import gcd

# A queue made of two stacks. New batches go on the in-stack; the oldest batch is on top of the out-stack.
# in_g = gcd of everything on the in-stack (0 when it is empty).
# outg[i] = gcd of outv[0..i], the out-stack from its bottom up to position i.
inv = []
in_g = 0
outv = []
outg = []


all_g = 0


def push_batch(x):
    global in_g, all_g
    inv.append(x)
    all_g = gcd(all_g, x)
    in_g = gcd(in_g, x)


def pop_batch():
    # Return the oldest batch and remove it, or -1 if the line is empty.
    global in_g
    if not outv:
        # Move everything only when the out-stack is empty; the oldest batch lands on top.
        while inv:
            x = inv.pop()
            g = gcd(outg[-1] if outg else 0, x)
            outv.append(x)
            outg.append(g)
        in_g = 0
    if not outv:
        return -1
    outg.pop()
    x = outv.pop()
    return x


def line_gcd():
    # gcd of the whole line = gcd(gcd of the in-stack, gcd of the out-stack). gcd(0, v) = v, so an empty line gives 0.
    # Mistake: one running gcd of every batch ever pushed; a batch that left the line still counts.
    return all_g


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    p = 1
    for _ in range(q):
        op = data[p]
        p += 1
        if op == b"+":
            push_batch(int(data[p]))
            p += 1
        elif op == b"-":
            x = pop_batch()
            out.append("EMPTY" if x == -1 else str(x))
        else:
            out.append(str(line_gcd()))
    sys.stdout.write("\n".join(out) + "\n")


main()
