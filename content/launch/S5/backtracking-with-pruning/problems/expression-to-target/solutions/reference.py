import sys

sys.setrecursionlimit(10000)


def build(i, done, last, s, T, rest, pow10, expr, found):
    # done: the sum of the finished numbers; last: the number being written, with its sign.
    n = len(s)
    # Base case: every digit is used, so last is finished too.
    if i == n:
        value = done + last  # viz: leaf
        if value == T:
            found.append("".join(expr))  # viz: found
        return
    # Bound: whatever comes next changes done by at most |last| * 10^(n - i) + rest[i].
    if abs(T - done) > abs(last) * pow10[n - i] + rest[i]:
        return
    d = ord(s[i]) - 48
    # Choice 1, nothing: the digit joins last. Not after a lone 0 (no leading zeros).
    if last != 0:
        expr.append(s[i])
        build(i + 1, done, last * 10 + d if last > 0 else last * 10 - d, s, T, rest, pow10, expr, found)
        expr.pop()
    # Choice 2, '+': last is finished, a new positive number starts.
    expr.append("+" + s[i])
    build(i + 1, done + last, d, s, T, rest, pow10, expr, found)
    expr.pop()
    # Choice 3, '-': last is finished, a new negative number starts.
    expr.append("-" + s[i])
    build(i + 1, done + last, -d, s, T, rest, pow10, expr, found)
    expr.pop()


def find_expressions(s, T):
    n = len(s)
    # rest[i] = the digits s[i..] read as one number; pow10[j] = 10^j.
    rest = [0] * (n + 1)
    pow10 = [1] * (n + 1)
    for j in range(1, n + 1):
        pow10[j] = pow10[j - 1] * 10
    for i in range(n - 1, -1, -1):
        rest[i] = (ord(s[i]) - 48) * pow10[n - 1 - i] + rest[i + 1]
    found = []
    build(1, 0, ord(s[0]) - 48, s, T, rest, pow10, [s[0]], found)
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
