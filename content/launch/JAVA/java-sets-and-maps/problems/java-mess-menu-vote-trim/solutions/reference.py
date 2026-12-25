import sys


def main():
    data = iter(sys.stdin.read().split())
    count = {}
    out = []
    for _ in range(int(next(data))):
        cmd = next(data)
        if cmd == "vote":
            d = next(data)
            count[d] = count.get(d, 0) + 1
            result = count[d]
        elif cmd == "votes":
            result = count.get(next(data), 0)
        elif cmd == "top":
            result = min(count, key=lambda d: (-count[d], d)) if count else "none"
        else:
            limit = int(next(data))
            gone = [d for d in count if count[d] < limit]
            for d in gone:
                del count[d]
            result = len(gone)
        out.append(f"{result} {len(count)}")
    print("\n".join(out))


main()
