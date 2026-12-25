import sys


def no(why):
    print(why)
    sys.exit(1)


def main():
    v = list(map(int, open(sys.argv[1]).read().split()))
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if want == ["-1"]:
        if got != ["-1"]:
            no("no valid row exists, the answer is -1")
        return
    m = v[0]
    c, lim = v[1:1 + m], v[1 + m:1 + 2 * m]
    if len(got) != sum(c):
        no("the row must use every basket")
    used = [0] * m
    last, run = -1, 0
    for t in got:
        if not t.isdigit() or not 1 <= int(t) <= m:
            no("not a kind number")
        x = int(t) - 1
        used[x] += 1
        run = run + 1 if x == last else 1
        last = x
        if run > lim[x]:
            no("a run is longer than its limit")
    if used != c:
        no("wrong number of baskets of some kind")


main()
