import sys
import re

import numpy as np


def clean_amounts(texts):
    def read(text):
        s = text.lower().strip()
        if s in ("", "n/a", "na", "nil", "-"):
            return np.nan
        sign, times = 1, 1
        if len(s) > 1 and s[0] == "(" and s[-1] == ")":
            sign, s = -1, s[1:-1].strip()
        if s.startswith("rs."):
            s = s[3:].strip()
        elif s.startswith("rs"):
            s = s[2:].strip()
        if s.endswith("lakh"):
            s, times = s[:-4].strip(), 100000
        elif s.endswith("k"):
            s, times = s[:-1].strip(), 1000
        s = s.replace(",", "")
        if re.fullmatch(r"-?[0-9]+(\.[0-9]+)?", s) is None:
            return np.nan
        return sign * times * abs(float(s)) if sign < 0 else times * float(s)

    return np.array([read(text) for text in texts], dtype=np.float64)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        texts = [row[1:-1] for row in rows[at + 1:at + 1 + n]]
        at += 1 + n
        values = clean_amounts(texts)
        print(" ".join("missing" if np.isnan(v) else "%.4f" % v for v in values))


main()
