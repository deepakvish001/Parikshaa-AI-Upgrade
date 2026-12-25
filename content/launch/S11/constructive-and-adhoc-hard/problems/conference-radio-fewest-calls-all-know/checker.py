import sys


def main():
    given = list(map(int, open(sys.argv[1]).read().split()))
    want = open(sys.argv[2]).read().split("\n")
    try:
        said = list(map(int, open(sys.argv[3]).read().split()))
    except ValueError:
        return "the output must hold integers only"
    best = []
    at = 0
    while at < len(want) and want[at].strip():
        q = int(want[at])
        best.append(q)
        at += q + 1
    pos = 0
    for case in range(given[0]):
        n, k = given[1 + 2 * case], given[2 + 2 * case]
        if pos >= len(said):
            return "case %d: missing" % (case + 1)
        q = said[pos]
        pos += 1
        if q > best[case]:
            return "case %d: %d calls, but %d are enough" % (case + 1, q, best[case])
        if q < 0:
            return "case %d: a negative number of calls" % (case + 1)
        know = [1 << i for i in range(n)]
        for _ in range(q):
            if pos >= len(said):
                return "case %d: a call is missing" % (case + 1)
            s = said[pos]
            members = said[pos + 1:pos + 1 + s] if s > 0 else []
            pos += 1 + max(s, 0)
            if s < 2 or s > k or len(members) != s or len(set(members)) != s:
                return "case %d: a call needs 2 to k different keepers" % (case + 1)
            if min(members) < 1 or max(members) > n:
                return "case %d: keeper out of range" % (case + 1)
            union = 0
            for v in members:
                union |= know[v - 1]
            for v in members:
                know[v - 1] = union
        full = (1 << n) - 1
        if any(x != full for x in know):
            return "case %d: somebody does not know everything" % (case + 1)
        if q < best[case]:
            return "case %d: better than the reference, check the reference" % (case + 1)
    if pos != len(said):
        return "extra output"
    return None


reason = main()
if reason:
    print(reason)
    sys.exit(1)
