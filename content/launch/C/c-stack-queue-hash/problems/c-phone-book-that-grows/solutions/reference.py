import sys


def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    number = {}
    buckets = [[]]
    out = []
    for _ in range(q):
        kind = next(it)
        key = int(next(it))
        m = len(buckets)
        if kind == "1":
            new = key not in number
            number[key] = int(next(it))
            if not new:
                continue
            buckets[key % m].insert(0, key)
            if len(number) > 2 * m:
                bigger = [[] for _ in range(2 * m + 1)]
                for chain in buckets:
                    for k in chain:
                        bigger[k % len(bigger)].insert(0, k)
                buckets = bigger
                out.append(f"grow {len(buckets)}")
        elif key in number:
            out.append(f"{number[key]} {buckets[key % m].index(key) + 1}")
        else:
            out.append("-1")
    out.append(f"ids {len(number)} buckets {len(buckets)}")
    print("\n".join(out))


main()
