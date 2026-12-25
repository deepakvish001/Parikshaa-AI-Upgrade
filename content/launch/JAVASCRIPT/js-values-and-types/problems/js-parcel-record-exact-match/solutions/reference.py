import sys


def read(words):
    w = next(words)
    if w == "A":
        k = int(next(words))
        return ("list", tuple(read(words) for _ in range(k)))
    if w[:2] == "b:":
        return ("num", str(int(w[2:])))
    if w[:2] == "n:":
        x = w[2:]
        if x == "NaN" or x == "Infinity" or x == "-Infinity":
            return ("odd", x)
        if x == "-0":
            return ("odd", x)
        f = float(x)
        if f == int(f):
            return ("num", str(int(f)))
        return ("frac", f)
    return ("other", w)


lines = sys.stdin.read().split("\n")
for c in range(int(lines[0])):
    a = read(iter(lines[1 + 2 * c].split()))
    b = read(iter(lines[2 + 2 * c].split()))
    print("SAME" if a == b else "DIFFERENT")
