import sys


def swap_gullaks(a, b):
    # Python passes the values in, and rebinding a or b here would not change the caller's names.
    # So the helper returns the swapped pair, and the caller writes: a, b = swap_gullaks(a, b).
    return b, a


def run_days(a, b, ops):
    # a = money in the gullak Aman holds, b = money in the gullak Bina holds.
    for op in ops:
        if op[0] == "S":
            a, b = swap_gullaks(a, b)  # viz: swap
        elif op[0] == "A":
            a += op[1]  # viz: add
        else:
            b += op[1]  # viz: add
    return a, b


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        a, b, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        ops = []
        for _ in range(m):
            c = data[pos].decode()
            pos += 1
            if c == "S":
                ops.append(("S", 0))
            else:
                ops.append((c, int(data[pos])))
                pos += 1
        a, b = run_days(a, b, ops)
        out.append(f"{a} {b}")
    sys.stdout.write("\n".join(out) + "\n")


main()
