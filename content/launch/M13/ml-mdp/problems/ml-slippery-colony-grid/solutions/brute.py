import sys


def answer(rows, slip, pay, r, c, move):
    here = rows[r][c]
    ends = {"U": 0.0, "R": 0.0, "D": 0.0, "L": 0.0, "stay": 0.0}
    if here in "HD":
        return [0.0, 0.0, 0.0, 0.0, 0.0, 1.0]
    if move in (0, 2):
        ways = [("UD"[move // 2], 1 - slip), ("L", slip / 2), ("R", slip / 2)]
    else:
        ways = [("RL"[move // 2], 1 - slip), ("U", slip / 2), ("D", slip / 2)]
    total = 0.0
    for name, chance in ways:
        y = r + (name == "D") - (name == "U")
        x = c + (name == "R") - (name == "L")
        inside = y in range(len(rows)) and x in range(len(rows[0]))
        if inside and rows[y][x] != "#":
            ends[name] += chance
            total += chance * (pay["."] + (pay[rows[y][x]] if rows[y][x] in "HD" else 0))
        else:
            ends["stay"] += chance
            total += chance * pay["."]
    return [total] + [ends[k] for k in ("U", "R", "D", "L", "stay")]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        h, slip, q = int(data[at]), float(data[at + 2]), int(data[at + 6])
        pay = {".": int(data[at + 3]), "H": int(data[at + 4]), "D": int(data[at + 5])}
        at += 7
        rows = data[at:at + h]
        at += h
        print(sum(1 for row in rows for x in row if x != "#"))
        for _ in range(q):
            r, c, move = int(data[at]), int(data[at + 1]), int(data[at + 2])
            at += 3
            print(" ".join("%.6f" % x for x in answer(rows, slip, pay, r, c, move)))


main()
