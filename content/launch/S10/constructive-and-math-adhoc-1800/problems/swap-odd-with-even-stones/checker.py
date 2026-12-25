import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    words = open(sys.argv[1]).read().split()
    n = int(words[0])
    a = [0] + [int(x) for x in words[1:n + 1]]
    best = int(open(sys.argv[2]).read().split()[0])
    out = open(sys.argv[3]).read().split()
    if not out or not all(w.isdigit() and len(w) < 10 for w in out):
        fail("the output must be whole numbers")
    k = int(out[0])
    if len(out) != 1 + 2 * k:
        fail("the number of swap lines does not match k")
    if k > best:
        fail("more swaps than needed")
    for t in range(k):
        i, j = int(out[1 + 2 * t]), int(out[2 + 2 * t])
        if not (1 <= i <= n and 1 <= j <= n) or i == j:
            fail("bad slot numbers")
        if (a[i] + a[j]) % 2 == 0:
            fail("a swap of two stones of the same kind")
        a[i], a[j] = a[j], a[i]
    if any(a[i] != i for i in range(1, n + 1)):
        fail("the row is not sorted at the end")
    if k < best:
        fail("fewer swaps than the reference found")


main()
