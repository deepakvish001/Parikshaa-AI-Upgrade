import sys


def best_scorer(q, ops):
    # ops[i] is ["add", name, points] or ["cross"]. Return (name, total).
    names, points = [], []
    for i in range(q):
        if ops[i][0] == "add":
            names.append(ops[i][1])  # viz: add
            points.append(int(ops[i][2]))
        elif names:
            names.pop()  # viz: cross
            points.pop()
    total = {}
    for name, value in zip(names, points):
        total[name] = total.get(name, 0) + value
    best, most = "none", 0
    for name, value in total.items():
        if value > most or (value == most and name < best):
            best, most = name, value
    return best, most


def main():
    rows = sys.stdin.read().split("\n")
    q = int(rows[0])
    ops = [rows[i].split() for i in range(1, q + 1)]
    print(*best_scorer(q, ops))


main()
