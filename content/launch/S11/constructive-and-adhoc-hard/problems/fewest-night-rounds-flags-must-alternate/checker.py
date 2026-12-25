import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    m = int(data[1])
    got = open(sys.argv[3]).read().split()
    want = int(open(sys.argv[2]).read().split()[0])
    if not got or not all(x.isdigit() for x in got):
        fail("numbers expected")
    values = list(map(int, got))
    r, at = values[0], 1
    used = [False] * m
    for k in range(r):
        if at + 2 > len(values):
            fail("output ends early")
        here, length = values[at], values[at + 1]
        at += 2
        if length < 1 or at + length > len(values):
            fail("bad round length")
        last = ""
        for e in values[at:at + length]:
            if not 1 <= e <= m or used[e - 1]:
                fail("a footbridge number is wrong or repeated")
            used[e - 1] = True
            u, v, c = int(data[3 * e - 1]), int(data[3 * e]), data[3 * e + 1]
            if here not in (u, v):
                fail(f"round {k + 1} jumps")
            if c == last:
                fail(f"round {k + 1} repeats a colour")
            here, last = u + v - here, c
        at += length
    if at != len(values) or not all(used):
        fail("extra output or a footbridge is missing")
    if r > want:
        fail(f"{r} rounds, {want} are enough")
    if r < want:
        fail("better than the reference: the reference is wrong")


main()
