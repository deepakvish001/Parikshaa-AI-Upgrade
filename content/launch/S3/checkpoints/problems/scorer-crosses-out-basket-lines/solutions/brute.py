import sys


def main():
    rows = sys.stdin.read().split("\n")
    q = int(rows[0])
    ops = [rows[i].split() for i in range(1, q + 1)]
    total = {}
    for i, op in enumerate(ops):
        if op[0] != "add":
            continue
        above = 0
        alive = True
        for later in ops[i + 1:]:
            if later[0] == "add":
                above += 1
            elif above:
                above -= 1
            else:
                alive = False
                break
        if alive:
            total[op[1]] = total.get(op[1], 0) + int(op[2])
    if not total:
        print("none 0")
        return
    best = min(total, key=lambda name: (-total[name], name))
    print(best, total[best])


main()
