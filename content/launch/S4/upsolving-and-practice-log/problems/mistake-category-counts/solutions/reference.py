import sys

# The fixed order of the categories: it breaks ties between equal counts.
CATS = ["misread", "edge-case", "overflow", "algorithm", "typo"]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    cnt = [0] * 5
    best_day, latest = 0, ""
    for k in range(n):
        day = int(data[1 + 3 * k])
        cat = data[3 + 3 * k].decode()
        c = CATS.index(cat)
        if day >= best_day:  # >=: on the same day, the line written later is the more recent one
            best_day, latest = day, cat
        cnt[c] += 1  # viz: count
    # Most frequent first; on equal counts the fixed order of CATS decides (c is the position in it).
    order = sorted(range(5), key=lambda c: (-cnt[c], c))
    out = []
    for c in order:
        if cnt[c] > 0:  # a category with no mistakes is not printed
            out.append(f"{CATS[c]} {cnt[c]}")  # viz: line
    out.append(latest)
    sys.stdout.write("\n".join(out) + "\n")


main()
