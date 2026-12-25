import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = [int(x) for x in open(sys.argv[1]).read().split()]
    n, k = data[0], data[1]
    b = data[2:2 + n]
    want = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if want[0] == "-1":
        if out != ["-1"]:
            fail("expected -1")
        return
    if len(out) != n + 1 or not all(w.isdigit() and len(w) < 20 for w in out):
        fail("expected the heaviest weight and n weights")
    top = int(out[0])
    a = [int(x) for x in out[1:]]
    best = int(want[0])
    if top > best:
        fail("the heaviest crate is heavier than needed")
    if max(a) != top:
        fail("the first number is not the heaviest weight")
    window = sum(a[:k])
    for i in range(n):
        if window != b[i]:
            fail("a total does not match")
        window += a[(i + k) % n] - a[i]
    if top < best:
        fail("lighter than the reference found")


main()
