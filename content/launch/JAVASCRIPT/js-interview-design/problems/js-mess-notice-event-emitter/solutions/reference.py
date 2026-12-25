import sys


def main():
    data = sys.stdin.read().split("\n")
    s, q = map(int, data[0].split())
    scripts = []
    for i in range(s):
        p = data[1 + i].split()
        scripts.append([(p[1 + 3 * j], int(p[2 + 3 * j]), p[3 + 3 * j]) for j in range(int(p[0]))])
    lists = {(b, e): [] for b in (1, 2) for e in (1, 2, 3)}
    used = set()
    out = []
    stamp = [0]

    def find(key, x):
        for item in lists[key]:
            if item[0] == x:
                return item
        return None

    def add(key, x, one):
        if find(key, x):
            return False
        stamp[0] += 1
        lists[key].append((x, one, stamp[0]))
        return True

    def remove(key, x):
        item = find(key, x)
        if not item:
            return False
        lists[key].remove(item)
        return True

    def emit(b, e, word):
        called = 0
        for item in list(lists[(b, e)]):
            if item not in lists[(b, e)]:
                continue
            if item[1]:
                lists[(b, e)].remove(item)
            run(b, item[0], word)
            called += 1
        return called

    def run(b, x, word):
        out.append(f"{b} {x} {word}")
        for j, (op, e, y) in enumerate(scripts[x - 1]):
            if op == "on":
                add((b, e), int(y), False)
            elif op == "once":
                add((b, e), int(y), True)
            elif op == "off":
                remove((b, e), int(y))
            elif (b, x, j) not in used:
                used.add((b, x, j))
                emit(b, e, y)

    for line in data[1 + s:1 + s + q]:
        op, b, e, y = line.split()
        b, e = int(b), int(e)
        if op == "emit":
            c = emit(b, e, y)
            out.append(f"done {c}")
        elif op == "off":
            out.append("yes" if remove((b, e), int(y)) else "no")
        else:
            out.append("yes" if add((b, e), int(y), op == "once") else "no")
    print("\n".join(out))


main()
