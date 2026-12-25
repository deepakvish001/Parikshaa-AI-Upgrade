import sys

import pandas as pd


def standard(codes):
    s = pd.Series(codes, dtype="str")
    if len(s) == 0:
        return s
    parts = s.str.split("-", expand=True)
    dept = parts[0].str.strip().str.upper()
    number = parts[1].str.strip().str.zfill(4)
    return dept + "-" + number


def still_out(issued, returned):
    taken = standard(issued).value_counts()
    back = standard(returned).value_counts()
    left = taken.sub(back, fill_value=0).astype(int)
    left = left[left > 0].sort_index()
    return list(zip(left.index.tolist(), left.tolist()))


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        n, m = map(int, lines[pos].split())
        rows = [x[1:-1] for x in lines[pos + 1:pos + 1 + n + m]]
        pos += 1 + n + m
        out = still_out(rows[:n], rows[n:])
        print(" ".join(f"{code}:{pieces}" for code, pieces in out) if out else "NONE")


main()
