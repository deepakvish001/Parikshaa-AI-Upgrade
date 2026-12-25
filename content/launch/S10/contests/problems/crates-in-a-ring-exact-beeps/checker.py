import sys


def main():
    data = open(sys.argv[1]).read().split()
    expected = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    t = int(data[0])
    e = g = 0
    for case in range(t):
        n, k = int(data[1 + 2 * case]), int(data[2 + 2 * case])
        possible = expected[e] != "-1"
        e += n if possible else 1
        if g >= len(got):
            return f"case {case + 1}: the output ends too early"
        if got[g] == "-1":
            if possible:
                return f"case {case + 1}: printed -1 but an order exists"
            g += 1
            continue
        part = got[g:g + n]
        g += n
        if len(part) != n:
            return f"case {case + 1}: expected {n} numbers"
        try:
            order = [int(x) for x in part]
        except ValueError:
            return f"case {case + 1}: not an integer"
        if sorted(order) != list(range(1, n + 1)):
            return f"case {case + 1}: not every crate exactly once"
        beeps = sum((order[j] + order[j - 1]) % 2 for j in range(n))
        if beeps != k:
            return f"case {case + 1}: {beeps} beeps instead of {k}"
        if not possible:
            return f"case {case + 1}: a valid order where the reference found none"
    if g != len(got):
        return "extra output"
    return ""


reason = main()
if reason:
    print(reason)
    sys.exit(1)
