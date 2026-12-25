import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    files = [(int(data[i]), data[i + 1]) for i in range(2, len(data), 2)]
    seen = []
    for _, path in files:
        parts = path.split("/")
        for d in range(1, len(parts) + 1):
            name = "/".join(parts[:d])
            if name not in seen:
                seen.append(name)
    rows = []
    for name in seen:
        inside = [s for s, p in files if p == name or p.startswith(name + "/")]
        rows.append((-sum(inside), len(inside), name))
    print(sum(s for s, _ in files))
    for total, _, name in sorted(rows)[:k]:
        print(name, -total)


main()
