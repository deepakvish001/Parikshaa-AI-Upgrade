import sys


def main():
    given = list(map(int, open(sys.argv[1]).read().split()))
    want = open(sys.argv[2]).read().split("\n")
    try:
        said = list(map(int, open(sys.argv[3]).read().split()))
    except ValueError:
        return "the output must hold integers only"
    at = 1
    line = 0
    pos = 0
    for case in range(given[0]):
        n = given[at]
        p = given[at + 1:at + 1 + n]
        at += n + 1
        best = int(want[line])
        line += best + 1
        if pos >= len(said):
            return "case %d: missing" % (case + 1)
        q = said[pos]
        pos += 1
        if q < 0 or q > best:
            return "case %d: %d moves, but %d are enough" % (case + 1, q, best)
        for _ in range(q):
            move = said[pos:pos + 4]
            pos += 4
            if len(move) != 4:
                return "case %d: a move is missing" % (case + 1)
            a, b, c, d = move
            if not 1 <= a <= b < c <= d <= n:
                return "case %d: a move needs 1 <= a <= b < c <= d <= n" % (case + 1)
            p[a - 1:d] = p[c - 1:d] + p[b:c - 1] + p[a - 1:b]
        if p != list(range(1, n + 1)):
            return "case %d: the wall is not in order" % (case + 1)
        if q < best:
            return "case %d: better than the reference, check the reference" % (case + 1)
    if pos != len(said):
        return "extra output"
    return None


reason = main()
if reason:
    print(reason)
    sys.exit(1)
