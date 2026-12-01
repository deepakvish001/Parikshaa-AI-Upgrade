import sys

out = []


def allowed(bal, op, x, y, v):
    # Check the rule BEFORE anything changes. "x in bal" only reads: it never creates x.
    if op == "O":
        return x not in bal
    if op == "D":
        return x in bal
    if op == "W":
        return x in bal and bal[x] >= v
    return x in bal and y in bal and x != y and bal[x] >= v


def apply(bal, op, x, y, v):
    if op == "O":
        bal[x] = 0
    elif op == "D":
        bal[x] += v
    elif op == "W":
        bal[x] -= v
    else:
        bal[x] -= v
        bal[y] += v


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    bal = {}
    first = 0
    p = 1
    for i in range(1, n + 1):
        op = data[p].decode()
        x = int(data[p + 1])
        y = v = 0
        if op == "O":
            p += 2
        elif op == "T":
            y, v = int(data[p + 2]), int(data[p + 3])
            p += 4
        else:
            v = int(data[p + 2])
            p += 3
        if allowed(bal, op, x, y, v):
            apply(bal, op, x, y, v)                                            # viz: apply
        elif first == 0:
            first = i                                                          # viz: first
    out.append("ALL OK" if first == 0 else f"BROKEN {first}")
    out.append(str(len(bal)))
    for x in sorted(bal):
        out.append(f"{x} {bal[x]}")                                            # viz: list
    sys.stdout.write("\n".join(out) + "\n")


main()
