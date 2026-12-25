import sys

import pandas as pd


def revise_tickets(tickets, off, limit):
    senior = tickets["age"] >= 60
    costly = tickets["fare"] >= limit
    tickets.loc[senior, "fare"] = (tickets.loc[senior, "fare"] - off).clip(lower=0)
    tickets.loc[tickets["fare"] >= limit, "mark"] = "CHECK"


def main():
    data = list(map(int, sys.stdin.read().split()))
    pos = 1
    for _ in range(data[0]):
        n, off, limit = data[pos], data[pos + 1], data[pos + 2]
        pos += 3
        block = data[pos:pos + 2 * n]
        pos += 2 * n
        tickets = pd.DataFrame({"age": block[0::2], "fare": block[1::2], "mark": ["-"] * n})
        revise_tickets(tickets, off, limit)
        print(*[f"{f}:{m}" for f, m in zip(tickets["fare"].tolist(), tickets["mark"].tolist())])


main()
