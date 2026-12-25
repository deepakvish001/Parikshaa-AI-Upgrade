import sys


def main():
    data = iter(sys.stdin.read().split())
    r, g, y, c, q = [int(next(data)) for _ in range(5)]
    cycle = r + g + y
    broken = False
    pos = 0
    out = []
    # pos = seconds since the start of the current RED
    for _ in range(q):
        op = next(data)
        if op == "1":
            t = int(next(data))
            if not broken:
                pos = (pos + t) % cycle
        elif op == "2":
            if not broken and r <= pos < r + g and r + g - pos > c:
                pos = r + g - c
        elif op == "3":
            broken = True
        elif broken:
            broken = False
            pos = 0
        if broken:
            out.append("BLINK")
        elif pos < r:
            out.append(f"RED {r - pos}")
        elif pos < r + g:
            out.append(f"GREEN {r + g - pos}")
        else:
            out.append(f"YELLOW {cycle - pos}")
    print("\n".join(out))


main()
