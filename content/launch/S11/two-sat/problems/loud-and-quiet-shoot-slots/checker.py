import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    n = int(data[0])
    if want[0] == "NO" and got == ["NO"]:
        return
    if len(got) != 2 or got[0] != "YES":
        fail("expected %s" % want[0])
    plan = got[1]
    if len(plan) != n or set(plan) - {"A", "B"}:
        fail("the plan must have n letters A or B")
    chosen = []
    for i in range(n):
        a, b, c, d, loud = map(int, data[1 + 5 * i:6 + 5 * i])
        chosen.append((a, b, loud) if plan[i] == "A" else (c, d, loud))
    any_end = loud_end = 0
    for s, t, loud in sorted(chosen, key=lambda x: (x[0], -x[2])):
        if s <= loud_end or (loud and s <= any_end):
            fail("a loud shoot shares a minute with another")
        any_end = max(any_end, t)
        if loud:
            loud_end = max(loud_end, t)
    if want[0] == "NO":
        fail("a valid plan where the reference says NO")


main()
