import sys

# SLOW (correct answers, too slow): keeps only the weights and scans the whole pile on every '?'.
# With 66000 parcels and 120000 questions that is about 8 * 10^9 comparisons.
pile, hist = [], []
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
out = []
for _ in range(q):
    c = data[pos]
    pos += 1
    if c == "+":
        w = int(data[pos])
        pos += 1
        pile.append(w)
        hist.append(("+", w))
    elif c == "-":
        if pile:
            hist.append(("-", pile.pop()))
    elif c == "u":
        if hist:
            kind, w = hist.pop()
            if kind == "+":
                pile.pop()
            else:
                pile.append(w)
    else:
        if pile:
            best = pile[0]
            for w in pile:
                if w < best:
                    best = w
            out.append(str(best))
        else:
            out.append("EMPTY")
print("\n".join(out))
