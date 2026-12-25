import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    n, q = int(rows[0][0]), int(rows[0][1])
    value = [None] * n
    bad = None
    pending = [False] * n
    left = 0
    for i in range(n):
        row = rows[1 + i]
        if row[0] == "p":
            pending[i] = True
            left += 1
        elif row[0] == "r":
            if bad is None:
                bad = (0, i, int(row[1]))
        else:
            value[i] = int(row[1])
    done = 0 if left == 0 and bad is None else None
    for j in range(q):
        row = rows[1 + n + j]
        i = int(row[0]) - 1
        if not pending[i]:
            continue
        pending[i] = False
        if row[1] == "ok":
            value[i] = int(row[2])
            left -= 1
            if left == 0 and bad is None and done is None:
                done = j + 1
        elif bad is None and done is None:
            bad = (j + 1, i, int(row[2]))
    if bad is not None:
        print(f"fail {bad[0]}")
        print(bad[1], bad[2])
    elif done is not None:
        print(f"ok {done}")
        print(" ".join(map(str, value)) or "-")
    else:
        print("pending")


main()
