import sys


def repair_table(table, policy):
    rows = []
    for row in table:
        if not any(x is None and p == "drop" for x, p in zip(row, policy)):
            rows.append(list(row))
    width = len(policy) + policy.count("flag")
    for j, p in enumerate(policy):
        here = sorted(r[j] for r in rows if r[j] is not None)
        k = len(here)
        fill = 0.0
        if p == "mean" and k > 0:
            fill = sum(here) / k
        if p == "median" and k > 0:
            fill = here[k // 2] if k % 2 == 1 else (here[k // 2 - 1] + here[k // 2]) / 2
        for r in rows:
            if p == "flag":
                r.append(1.0 if r[j] is None else 0.0)
            if r[j] is None:
                r[j] = fill
    return rows, width


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        policy = data[at:at + c]
        at += c
        table = []
        for _ in range(n):
            table.append([None if w == "nan" else float(w) for w in data[at:at + c]])
            at += c
        rows, width = repair_table(table, policy)
        print(len(rows), width)
        for row in rows:
            print(" ".join("%.6f" % x for x in row))


main()
