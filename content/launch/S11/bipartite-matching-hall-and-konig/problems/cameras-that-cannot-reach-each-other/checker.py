import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    d = list(map(int, open(sys.argv[1]).read().split()))
    n, m = d[0], d[1]
    want = int(open(sys.argv[2]).read().split()[0])
    got = open(sys.argv[3]).read().split()
    if not got or not all(x.isdigit() and len(x) < 7 for x in got):
        fail("the output must be numbers")
    size = int(got[0])
    rooms = [int(x) for x in got[1:]]
    if size != len(rooms):
        fail("the count does not match the rooms listed")
    if len(set(rooms)) != size or not all(1 <= r <= n for r in rooms):
        fail("rooms must be different and between 1 and n")
    if size < want:
        fail("a larger set of cameras exists")
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[d[2 + 2 * i]].append(d[3 + 2 * i])
    chosen = set(rooms)
    for s in rooms:
        seen = {s}
        stack = [s]
        while stack:
            for w in out[stack.pop()]:
                if w not in seen:
                    if w in chosen:
                        fail("one camera room can walk to another")
                    seen.add(w)
                    stack.append(w)
    if size > want:
        fail("larger than the reference answer: the reference is wrong")


main()
