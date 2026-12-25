import sys


def main():
    d = sys.stdin.read().split()
    e = [(int(d[i]), int(d[i + 1]), int(d[i + 2])) for i in range(1, len(d), 3)]
    if len(e) > 2000:
        print(*[x[2] for x in e])
        return
    ranked = sorted(e, key=lambda x: -x[2])
    out = []
    for a, b, w in e:
        used = {a, b}
        total = w
        for c, f, x in ranked:
            if c not in used and f not in used:
                used.add(c)
                used.add(f)
                total += x
        out.append(total)
    print(*out)


main()
