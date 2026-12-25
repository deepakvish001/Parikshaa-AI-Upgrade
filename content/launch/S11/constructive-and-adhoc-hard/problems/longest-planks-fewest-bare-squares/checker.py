import sys


def main():
    given = list(map(int, open(sys.argv[1]).read().split()))
    want = open(sys.argv[2]).read().split()
    said = open(sys.argv[3]).read().split()
    at = 0
    for case in range(given[0]):
        n, m, k = given[1 + 3 * case:4 + 3 * case]
        rows = said[at:at + n]
        best = sum(row.count(".") for row in want[at:at + n])
        at += n
        if len(rows) != n or any(len(row) != m or row.strip("-|.") for row in rows):
            return "room %d: need %d rows of %d characters from - | ." % (case + 1, n, m)
        for mark, lines in (("-", rows), ("|", ["".join(c) for c in zip(*rows)])):
            for line in lines:
                run = 0
                for ch in line:
                    if ch == mark:
                        run += 1
                        continue
                    if run % k:
                        return "room %d: a run of %s is not made of whole planks" % (case + 1, mark)
                    run = 0
                if run % k:
                    return "room %d: a run of %s is not made of whole planks" % (case + 1, mark)
        bare = sum(row.count(".") for row in rows)
        if bare > best:
            return "room %d: %d bare squares, %d are enough" % (case + 1, bare, best)
        if bare < best:
            return "room %d: fewer bare squares than the reference, check the reference" % (case + 1)
    if at != len(said):
        return "extra output"
    return None


reason = main()
if reason:
    print(reason)
    sys.exit(1)
