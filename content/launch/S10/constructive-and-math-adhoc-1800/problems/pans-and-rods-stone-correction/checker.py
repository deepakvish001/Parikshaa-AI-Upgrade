import sys


def fail(why):
    print(why)
    sys.exit(1)


def number(word):
    body = word[1:] if word[:1] == "-" else word
    return body.isdigit() and len(body) < 18


def main():
    data = [int(w) for w in open(sys.argv[1]).read().split()]
    n = data[0]
    d = data[1:n + 1]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if want[0] == "-1":
        if out != ["-1"]:
            fail("expected -1")
        return
    if len(out) != n + 1 or not all(number(w) for w in out):
        fail("expected the work and n numbers")
    work = int(out[0])
    x = [int(w) for w in out[1:]]
    got = [0] * (n + 1)
    total = 0
    for j in range(n):
        got[data[n + 1 + 2 * j]] += x[j]
        got[data[n + 2 + 2 * j]] += x[j]
        total += abs(x[j])
    if got[1:] != d:
        fail("a pan does not change by d")
    if total != work:
        fail("the printed work is not the sum of |x|")
    if work != int(want[0]):
        fail("the work is not the least")


main()
