import sys


def count_lessons(p, q, who, what):
    # pair i: karigar who[i] can do order what[i]. Return the number of useful lessons.
    sys.setrecursionlimit(10000)
    can = [[] for _ in range(p + 1)]
    knows = [[] for _ in range(q + 1)]
    for a, b in zip(who, what):
        can[a].append(b)
        knows[b].append(a)
    holder = [0] * (q + 1)
    job = [0] * (p + 1)
    seen = [False] * (q + 1)

    def place(a):
        for b in can[a]:
            if not seen[b]:
                seen[b] = True
                if not holder[b] or place(holder[b]):
                    holder[b] = a
                    job[a] = b
                    return True
        return False

    grew = True
    while grew:
        grew = False
        seen[:] = [False] * (q + 1)
        for a in range(1, p + 1):
            if not job[a] and place(a):
                grew = True  # viz: match

    def reach(count, near, mine, other):
        found = [False] * (count + 1)
        todo = [x for x in range(1, count + 1) if not mine[x]]
        for x in todo:
            found[x] = True
        for x in todo:
            for y in near[x]:
                z = other[y]
                if z and not found[z]:
                    found[z] = True
                    todo.append(z)
        return len(todo)

    free_side = reach(p, can, job, holder)  # viz: left
    order_side = reach(q, knows, holder, job)  # viz: right
    return free_side * order_side


def main():
    data = sys.stdin.read().split()
    p, q = int(data[0]), int(data[1])
    who = [int(x) for x in data[3::2]]
    what = [int(x) for x in data[4::2]]
    print(count_lessons(p, q, who, what))


main()
