import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    hanging = {}
    for event in range(1, int(data[0]) + 1):
        kind = data[at]
        if kind == "-":
            del hanging[int(data[at + 1])]
            at += 2
            continue
        px, py = int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == "+":
            hanging[event] = (px, py)
        else:
            lit = False
            for cx, cy in hanging.values():
                if (px - cx) ** 2 + (py - cy) ** 2 <= cx * cx + cy * cy:
                    lit = True
                    break
            print("YES" if lit else "NO")


main()
