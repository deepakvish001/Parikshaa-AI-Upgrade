import sys


def far(a, b):
    return sum((p - q) ** 2 for p, q in zip(a, b))


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        c, d, ops = map(int, rows[at])
        centres = [[int(v) for v in r] for r in rows[at + 1:at + 1 + c]]
        at += 1 + c
        shop = {}
        for op in rows[at:at + ops]:
            rest = [int(v) for v in op[1:]]
            if op[0] == "A":
                shop[rest[0]] = rest[1:]
            elif op[0] == "D":
                shop.pop(rest[0], None)
            else:
                k, probe, q = rest[0], rest[1], rest[2:]
                opened = sorted(range(c), key=lambda i: (far(centres[i], q), i))[:probe]
                near = []
                for number, v in shop.items():
                    home = min(range(c), key=lambda i: (far(centres[i], v), i))
                    if home in opened:
                        near.append((far(v, q), number))
                found = [number for _, number in sorted(near)[:k]]
                if op[0] == "S":
                    print(" ".join(map(str, [c + len(near)] + found)))
                else:
                    every = sorted((far(v, q), number) for number, v in shop.items())[:k]
                    hit = sum(1 for _, number in every if number in found)
                    print("%.6f" % (hit / len(every) if every else 1.0))
        at += ops


main()
