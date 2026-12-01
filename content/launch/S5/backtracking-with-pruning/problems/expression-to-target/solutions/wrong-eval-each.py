import sys

sys.setrecursionlimit(10000)


def build(i, s, T, expr, found):
    # SLOW: carries only the text. Every full expression is checked at the end
    # by splitting it and calling eval, so each of the 3^(n - 1) leaves costs a parse.
    if i == len(s):
        numbers = expr.replace("-", "+").split("+")
        if any(len(x) > 1 and x[0] == "0" for x in numbers):
            return
        if eval(expr) == T:
            found.append(expr)
        return
    build(i + 1, s, T, expr + s[i], found)
    build(i + 1, s, T, expr + "+" + s[i], found)
    build(i + 1, s, T, expr + "-" + s[i], found)


def find_expressions(s, T):
    found = []
    build(1, s, T, s[0], found)
    return found


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        s, T = data[1 + 2 * q], int(data[2 + 2 * q])
        found = find_expressions(s, T)
        out.extend(found)
        out.append(str(len(found)))
    sys.stdout.write("\n".join(out) + "\n")


main()
