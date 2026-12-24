import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n - 1)]
    out = []
    for shut in data[2 + 2 * (n - 1):]:
        wet = {1}
        changed = True
        while changed:
            changed = False
            for i, (a, b) in enumerate(pairs):
                if i != shut - 1 and (a in wet) != (b in wet):
                    wet.add(a)
                    wet.add(b)
                    changed = True
        out.append(n - len(wet))
    print(*out)


main()
