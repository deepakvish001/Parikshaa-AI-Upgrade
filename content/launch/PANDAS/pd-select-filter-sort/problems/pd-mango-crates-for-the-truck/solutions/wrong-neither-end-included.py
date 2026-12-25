import sys
import pandas as pd


def crates_to_load(crates, wanted, sprayed, low, high):
    fruit_ok = crates["fruit"].isin(wanted)
    field_ok = ~crates["field"].isin(sprayed)
    weight_ok = crates["kg"].between(low, high, inclusive="neither")
    return crates[fruit_ok & field_ok & weight_ok]


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, low, high = map(int, lines[at].split())
        wanted = lines[at + 1].split()[1:]
        sprayed = lines[at + 2].split()[1:]
        at += 3
        rows = [line.split() for line in lines[at:at + n]]
        at += n
        crates = pd.DataFrame({
            "cid": [int(r[0]) for r in rows],
            "fruit": [r[1] for r in rows],
            "field": [r[2] for r in rows],
            "kg": [int(r[3]) for r in rows],
        })
        load = crates_to_load(crates, wanted, sprayed, low, high)
        print(" ".join(map(str, [len(load), int(load["kg"].sum())] + load["cid"].tolist())))


main()
