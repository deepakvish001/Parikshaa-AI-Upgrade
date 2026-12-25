import sys


def main():
    it = iter(sys.stdin.read().split())
    plates = {}
    out = []
    for _ in range(int(next(it))):
        op = next(it)
        if op == "size":
            out.append(len(plates))
            continue
        t = next(it)
        k = next(it)
        key = (t, int(k) if t == "n" else k)
        if op == "add":
            plates[key] = plates.get(key, 0) + 1
        out.append(plates.get(key, 0))
    print("\n".join(map(str, out)))


main()
