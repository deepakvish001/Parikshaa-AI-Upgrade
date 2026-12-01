import sys

# Plain and slow: keep the list of accepted entries, and for every check rebuild what is
# needed (is an account open, what is its balance) from that list alone.
data = sys.stdin.read().split()
n = int(data[0])
entries = []
p = 1
for _ in range(n):
    op = data[p]
    if op == "O":
        entries.append((op, int(data[p + 1]), 0, 0)); p += 2
    elif op == "T":
        entries.append((op, int(data[p + 1]), int(data[p + 2]), int(data[p + 3]))); p += 4
    else:
        entries.append((op, int(data[p + 1]), 0, int(data[p + 2]))); p += 3

accepted = []


def is_open(a):
    return any(e[0] == "O" and e[1] == a for e in accepted)


def balance(a):
    b = 0
    for op, x, y, v in accepted:
        if op == "D" and x == a:
            b += v
        elif op == "W" and x == a:
            b -= v
        elif op == "T":
            if x == a:
                b -= v
            if y == a:
                b += v
    return b


first = 0
for i, (op, x, y, v) in enumerate(entries, 1):
    if op == "O":
        good = not is_open(x)
    elif op == "D":
        good = is_open(x)
    elif op == "W":
        good = is_open(x) and balance(x) >= v
    else:
        good = is_open(x) and is_open(y) and x != y and balance(x) >= v
    if good:
        accepted.append((op, x, y, v))
    elif first == 0:
        first = i
accounts = sorted(e[1] for e in accepted if e[0] == "O")
lines = ["ALL OK" if first == 0 else f"BROKEN {first}", str(len(accounts))]
lines += [f"{a} {balance(a)}" for a in accounts]
print("\n".join(lines))
