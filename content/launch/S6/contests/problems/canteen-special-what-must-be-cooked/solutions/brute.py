import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k, s = data[0], data[1], data[2], data[3]
    t = [0] + data[4:4 + n]
    at = 4 + n
    needs = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    ready = set(data[at + 2 * m:at + 2 * m + k])
    must = set()
    if s not in ready:
        must.add(s)
    changed = True
    while changed:
        changed = False
        for a, b in needs:
            if a in must and b not in ready and b not in must:
                must.add(b)
                changed = True
    finish = {v: t[v] for v in must}
    changed = True
    while changed:
        changed = False
        for a, b in needs:
            if a in must and b in must and finish[b] + t[a] > finish[a]:
                finish[a] = finish[b] + t[a]
                changed = True
    print(sum(t[v] for v in must), finish.get(s, 0))


main()
