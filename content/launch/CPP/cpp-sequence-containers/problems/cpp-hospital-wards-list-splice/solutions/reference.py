import sys


def main():
    lines = sys.stdin.read().split("\n")
    w, q = map(int, lines[0].split())
    after = {}
    before = {}
    head = [0] * (w + 1)
    tail = [0] * (w + 1)
    size = [0] * (w + 1)
    visits = {}
    count = 0

    def cut(a, first, last, n):
        p, s = before[first], after[last]
        if p:
            after[p] = s
        else:
            head[a] = s
        if s:
            before[s] = p
        else:
            tail[a] = p
        size[a] -= n

    def put_end(b, first, last, n):
        before[first] = tail[b]
        after[last] = 0
        if tail[b]:
            after[tail[b]] = first
        else:
            head[b] = first
        tail[b] = last
        size[b] += n

    for line in lines[1:q + 1]:
        t = list(map(int, line.split()))
        kind, a = t[0], t[1]
        if kind == 1:
            count += 1
            put_end(a, count, count, 1)
        elif kind in (2, 4):
            b = t[2]
            if a == b or not size[a]:
                continue
            n = size[a] if kind == 2 else min(t[3], size[a])
            last = tail[a]
            first = head[a]
            if n < size[a]:
                first = last
                for _ in range(n - 1):
                    first = before[first]
            cut(a, first, last, n)
            put_end(b, first, last, n)
        elif kind == 3:
            b = t[2]
            if a == b or not size[a]:
                continue
            x = head[a]
            cut(a, x, x, 1)
            before[x] = 0
            after[x] = head[b]
            if head[b]:
                before[head[b]] = x
            else:
                tail[b] = x
            head[b] = x
            size[b] += 1
        elif kind == 5:
            print(size[a], head[a] or -1, tail[a] or -1)
        else:
            visits[a] = visits.get(a, 0) + 1
            print(visits[a])
    for i in range(1, w + 1):
        h = 0
        x = head[i]
        while x:
            h = (h * 131 + x) % 1000000007
            x = after[x]
        print(size[i], h)


main()
