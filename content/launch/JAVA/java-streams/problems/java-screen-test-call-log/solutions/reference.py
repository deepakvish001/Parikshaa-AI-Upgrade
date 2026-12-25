import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    n, q = next(it), next(it)
    queue = [next(it) for _ in range(n)]
    for _ in range(q):
        kind, low, k = next(it), next(it), next(it)
        log = []

        def looked(source):
            for s in source:
                log.append(f"see {s}")
                yield s

        source = looked(queue)
        if kind == 2:
            source = iter(sorted(source))
        picked = []
        for s in source:
            if s < low:
                continue
            log.append(f"call {s}")
            picked.append(s)
            if len(picked) >= k:
                break
        print(", ".join(log))
        print(" ".join(["picked:"] + [str(s) for s in picked]))


main()
