import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    n, q, k = (int(x) for x in rows[0])
    if k == 0 or k > n:
        print("ok 0" if k == 0 else "no 0")
        print("-")
        return
    yes = []
    no = {}
    pending = set()

    def tell(i, how, x, step):
        if how == "ok":
            yes.append(x)
            if len(yes) == k:
                return ("ok", step, yes)
        else:
            no[i] = x
            if len(no) > n - k:
                return ("no", step, [no[p] for p in sorted(no)])
        return None

    result = None
    for i in range(n):
        row = rows[1 + i]
        if row[0] == "p":
            pending.add(i)
        elif result is None:
            result = tell(i, "no" if row[0] == "r" else "ok", int(row[1]), 0)
    for j in range(q):
        row = rows[1 + n + j]
        i = int(row[0]) - 1
        if result is None and i in pending:
            pending.remove(i)
            result = tell(i, row[1], int(row[2]), j + 1)
    if result is None:
        print("pending")
    else:
        print(result[0], result[1])
        print(" ".join(map(str, result[2])) or "-")


main()
