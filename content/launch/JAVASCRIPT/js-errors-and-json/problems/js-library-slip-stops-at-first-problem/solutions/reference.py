import sys


def check(books, limit):
    if not books:
        return "empty slip"
    if len(books) > limit:
        return "too many books"
    return None


def main():
    it = iter(map(int, sys.stdin.read().split()))
    b, q, limit = next(it), next(it), next(it)
    copies = [next(it) for _ in range(b)]
    torn = [next(it) for _ in range(b)]
    total = sum(copies)
    calls = 0
    out = []
    for _ in range(q):
        kind = next(it)
        books = [next(it) for _ in range(next(it))]
        problem = check(books, limit)
        if kind == 1:
            out.append("fine" if problem is None else "refused: " + problem)
            continue
        given = 0
        if problem is None:
            for x in books:
                calls += 1
                if x > b:
                    problem = "unknown book %d" % x
                elif torn[x - 1]:
                    problem = "torn tag, try %d" % calls
                elif copies[x - 1] == 0:
                    problem = "no copy of %d" % x
                if problem is not None:
                    break
                copies[x - 1] -= 1
                total -= 1
                given += 1
        if problem is None:
            out.append("lent %d | left %d" % (given, total))
        else:
            out.append("stopped after %d: %s | left %d" % (given, problem, total))
    print("\n".join(out))


main()
