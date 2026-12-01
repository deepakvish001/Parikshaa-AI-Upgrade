import sys


def evaluate(s):
    # One pass with a running term: total holds the closed terms, term is the term being built,
    # with its sign. * multiplies the term; + or - closes it and starts a new one.
    total = 0
    term = 0
    op = "+"          # the operator just before the number being read
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c == " ":
            i += 1
        elif "0" <= c <= "9":
            x = 0
            while i < n and "0" <= s[i] <= "9":
                x = x * 10 + (ord(s[i]) - 48)
                i += 1
            if op == "*":
                term = term * x  # viz: times
            else:
                total += term
                term = x if op == "+" else -x  # viz: new-term
        else:
            op = c
            i += 1
    return total + term


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(1, t + 1):
        s = lines[k].rstrip("\r")
        out.append(str(evaluate(s)))
    sys.stdout.write("\n".join(out) + "\n")


main()
