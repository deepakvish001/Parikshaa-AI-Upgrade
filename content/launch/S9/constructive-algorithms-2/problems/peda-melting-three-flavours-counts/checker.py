import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    have, want = data[:3], data[3:]
    expected = open(sys.argv[2]).read().split()
    out = open(sys.argv[3]).read().split()
    if not out:
        fail("empty output")
    if expected[0] == "-1":
        if out != ["-1"]:
            fail("it is impossible, expected -1")
        return
    if out[0] != expected[0]:
        fail(f"expected {expected[0]} melts")
    m = int(expected[0])
    if len(out) != (2 if m else 1):
        fail("wrong number of tokens")
    plan = out[1] if m else ""
    if len(plan) != m or set(plan) - set("KPC"):
        fail("the string must have m letters from K, P, C")
    for ch in plan:
        i = "KPC".index(ch)
        have = [v - 1 for v in have]
        have[i] += 3
        if min(have) < 0:
            fail("a melt used a flavour that was not there")
    if have != want:
        fail("the final counts are wrong")


main()
