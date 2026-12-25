import re
import sys


def summarise(lines):
    good = []
    reasons = []
    for line in lines:
        w = line.split()
        if len(w) != 4:
            reasons.append("words")
        elif not re.fullmatch(r"([01][0-9]|2[0-3]):[0-5][0-9]", w[0]):
            reasons.append("time")
        elif not re.fullmatch(r"[0-9]{5}", w[1]):
            reasons.append("train")
        elif w[2] != "ARR" and w[2] != "DEP":
            reasons.append("event")
        elif not re.fullmatch(r"[0-9]+", w[3]):
            reasons.append("delay")
        elif good and w[0] < good[-1][0]:
            reasons.append("order")
        else:
            good.append((w[0], w[1], int(w[3])))
    out = [f"good {len(good)} bad {len(reasons)}"]
    for r in "words time train event delay order".split():
        if r in reasons:
            out.append(f"{r} {reasons.count(r)}")
    for train in sorted({g[1] for g in good}):
        delays = [g[2] for g in good if g[1] == train]
        out.append(f"{train} {len(delays)} {sum(delays)} {max(delays)}")
    return out


rows = sys.stdin.read().split("\n")
print("\n".join(summarise(rows[1:int(rows[0]) + 1])))
