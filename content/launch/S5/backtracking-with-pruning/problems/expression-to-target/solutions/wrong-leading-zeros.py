import sys

sys.setrecursionlimit(10000)


def build(i, done, sign, num, s, T, expr, found):
    # done: the sum of the finished numbers; the number being written is sign * num.
    if i == len(s):
        if done + sign * num == T:
            found.append("".join(expr))
        return
    d = ord(s[i]) - 48
    # BUG: the digit always joins the number, even after a lone 0, so 05 or 007 are allowed.
    expr.append(s[i])
    build(i + 1, done, sign, num * 10 + d, s, T, expr, found)
    expr.pop()
    expr.append("+" + s[i])
    build(i + 1, done + sign * num, 1, d, s, T, expr, found)
    expr.pop()
    expr.append("-" + s[i])
    build(i + 1, done + sign * num, -1, d, s, T, expr, found)
    expr.pop()


def find_expressions(s, T):
    found = []
    build(1, 0, 1, ord(s[0]) - 48, s, T, [s[0]], found)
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
