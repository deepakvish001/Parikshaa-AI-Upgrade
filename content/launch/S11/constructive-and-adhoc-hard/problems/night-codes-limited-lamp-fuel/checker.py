import sys


def main():
    given = list(map(int, open(sys.argv[1]).read().split()))
    want = open(sys.argv[2]).read().split("\n")
    try:
        said = list(map(int, open(sys.argv[3]).read().split()))
    except ValueError:
        return "the output must hold integers only"
    at = 0
    pos = 0
    for case in range(given[0]):
        n, k = given[1 + 2 * case], given[2 + 2 * case]
        best = int(want[at])
        at += n + 1
        if pos >= len(said):
            return "case %d: missing" % (case + 1)
        m = said[pos]
        pos += 1
        if m > best:
            return "case %d: %d nights, but %d are enough" % (case + 1, m, best)
        if m < 1:
            return "case %d: m must be positive" % (case + 1)
        load = {}
        seen = set()
        for _ in range(n):
            if pos >= len(said):
                return "case %d: a code is missing" % (case + 1)
            w = said[pos]
            code = said[pos + 1:pos + 1 + w] if w > 0 else []
            pos += 1 + max(w, 0)
            if w < 1 or len(code) != w or len(set(code)) != w or min(code) < 1 or max(code) > m:
                return "case %d: a code needs 1 or more different nights from 1 to m" % (case + 1)
            key = tuple(sorted(code))
            if key in seen:
                return "case %d: two lighthouses have the same code" % (case + 1)
            seen.add(key)
            for d in code:
                load[d] = load.get(d, 0) + 1
                if load[d] > k:
                    return "case %d: night %d has more than k lamps" % (case + 1, d)
        if m < best:
            return "case %d: better than the reference, check the reference" % (case + 1)
    if pos != len(said):
        return "extra output"
    return None


reason = main()
if reason:
    print(reason)
    sys.exit(1)
