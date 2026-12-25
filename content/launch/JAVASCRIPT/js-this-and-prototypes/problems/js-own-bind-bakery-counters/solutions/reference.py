import sys

MOD = 1000003


def extend(state, items):
    length, total, code = state
    for x in items:
        length += 1
        total += x
        code = (code * 31 + x) % MOD
    return length, total, code


def main():
    it = iter(sys.stdin.read().split())
    n, q = int(next(it)), int(next(it))
    orders = [0] * (n + 1)
    money = [0] * (n + 1)
    buttons = [None]
    out = []
    for _ in range(q):
        op = next(it)
        f = int(next(it))
        c = int(next(it)) if op != "run" else 0
        k = int(next(it))
        items = [int(next(it)) for _ in range(k)]
        if op == "bind":
            if f == 0:
                buttons.append((c, extend((0, 0, 0), items)))
            else:
                buttons.append((buttons[f][0], extend(buttons[f][1], items)))
        else:
            own, state = buttons[f]
            length, total, code = extend(state, items)
            orders[own] += 1
            money[own] += total
            out.append(f"{own} {orders[own]} {money[own]} {length} {code}")
    print("\n".join(out) if out else "none")


main()
