q = int(input())
size, most = map(int, input().split())
items = []          # [name, time, count, sum]
shrinks = [0]


def is_shrunk(at):
    end_of_block = at - at % size + size
    return any(end_of_block <= before for before in shrinks)


def total(name, start, end):
    hit = [(c, s) for n, t, c, s in items if n == name and start <= t < end]
    return sum(c for c, _ in hit), sum(s for _, s in hit)


for _ in range(q - 1):
    what, *w = input().split()
    if what == "add":
        names = {i[0] for i in items}
        at = int(w[1])
        if is_shrunk(at) or (w[0] not in names and len(names) >= most):
            print("refused")
        else:
            items.append([w[0], at, 1, int(w[2])])
            print("stored")
    elif what == "shrink":
        shrinks.append(int(w[0]))
        left, groups = [], {}
        for n, t, c, s in items:
            if is_shrunk(t):
                g = groups.setdefault((n, t - t % size), [0, 0])
                g[0] += c
                g[1] += s
            else:
                left.append([n, t, c, s])
        items = left + [[n, t, c, s] for (n, t), (c, s) in groups.items()]
        print(len(items))
    elif what == "total":
        print(*total(w[0], int(w[1]), int(w[2])))
    else:
        limit, minutes, now = map(int, w[1:])
        ok = True
        for back in range(1, minutes + 1):
            m = now // 60 - back
            c, s = total(w[0], 60 * m, 60 * m + 60)
            if c == 0 or s / c <= limit:
                ok = False
        print("ring" if ok else "quiet")
