import sys

# Correct, too slow: the "by hand" method. Inside the first innermost bracket (or the whole line),
# scan every operator to find the one that must go first (strongest; leftmost if it groups left to right,
# rightmost if right to left), glue it with its two operands, and scan again. O(n) per operator.


def convert(s, prec, right):
    toks = list(s)
    while True:
        close = -1
        for i, tk in enumerate(toks):
            if tk == ")":
                close = i
                break
        if close == -1:
            lo, hi = 0, len(toks)
        else:
            lo = close
            while toks[lo] != "(":
                lo -= 1
            hi = close
            lo += 1
        part = toks[lo:hi]
        while len(part) > 1:
            best = -1
            for j in range(1, len(part), 2):  # operators sit at odd places
                op = part[j]
                if best == -1 or prec[op] > prec[part[best]] or (prec[op] == prec[part[best]] and right[op]):
                    best = j
            part[best - 1:best + 2] = [part[best - 1] + part[best + 1] + part[best]]
        if close == -1:
            return part[0]
        toks[lo - 1:hi + 1] = part


data = sys.stdin.read().split()
k = int(data[0])
prec, right = {}, {}
pos = 1
for _ in range(k):
    prec[data[pos]] = int(data[pos + 1])
    right[data[pos]] = data[pos + 2] == "R"
    pos += 3
t = int(data[pos])
print("\n".join(convert(data[pos + 1 + q], prec, right) for q in range(t)))
