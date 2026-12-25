import sys

import pandas as pd


def shelf_order(labels):
    if not labels:
        return []
    s = pd.Series(labels, dtype="str")
    parts = s.str.split("-", expand=True)
    parts.columns = ["section", "rack", "slot"]
    parts["rack"] = parts["rack"].astype(int)
    parts["slot"] = parts["slot"].astype(int)
    order = parts.sort_values(["rack", "section", "slot"]).index
    return s.loc[order].tolist()


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        labels = lines[pos].split()[1:]
        pos += 1
        answer = shelf_order(labels)
        print(" ".join(answer) if answer else "EMPTY")


main()
