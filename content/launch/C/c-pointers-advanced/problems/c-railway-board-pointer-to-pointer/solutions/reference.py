import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    names = data[2:2 + n]
    platform = list(range(n))
    screen = list(range(n))
    index = list(range(n))
    pos = 2 + n
    out = []
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == "A":
            index.sort(key=lambda p: (names[platform[p]], p))
            continue
        a = int(data[pos]) - 1
        pos += 1
        if op in ("S", "I"):
            p = screen[a] if op == "S" else index[a]
            out.append(f"{p + 1} {names[platform[p]]} {platform[p] + 1}")
            continue
        b = int(data[pos]) - 1
        pos += 1
        if op == "B":
            platform[a], platform[b] = platform[b], platform[a]
        elif op == "P":
            screen[a] = b
        else:
            screen[a], screen[b] = screen[b], screen[a]
    print("\n".join(out))


main()
