import sys
from math import comb


def camp_plan(n, k, first_day):
    # first_day is a list of n children, team after team. Return a list of days in the same form.
    groups = n // k
    days = comb(n - 1, k - 1)
    kind = [[0] * groups for _ in range(days)]  # which half team stands at each place of a day
    teams = [[[] for _ in range(groups)] for _ in range(days)]
    size = [0]  # size[s] = children in half team s
    for child in range(n):
        later = n - child - 1
        room = [comb(later, k - 1 - s) if s < k else 0 for s in size]  # on how many days s gets the child
        taken = [[] for _ in size]
        pick = [-1] * days
        for d in range(days):
            best, spare = -1, 0
            for s in kind[d]:
                if room[s] - len(taken[s]) > spare:
                    best, spare = s, room[s] - len(taken[s])
            if best >= 0:
                pick[d] = best
                taken[best].append(d)
        for start in range(days):
            if pick[start] >= 0:
                continue
            came = {}  # half team -> the day that asked for it
            queue = [start]
            free = -1
            for d in queue:
                for s in kind[d]:
                    if s not in came and room[s]:
                        came[s] = d
                        if len(taken[s]) < room[s]:
                            free = s
                            break
                        queue += taken[s]
                if free >= 0:
                    break
            while free >= 0:
                d = came[free]
                old = pick[d]
                pick[d] = free
                taken[free].append(d)
                if old >= 0:
                    taken[old].remove(d)
                free = old
        grown = {}
        for d in range(days):
            s = pick[d]
            if s not in grown:
                grown[s] = len(size)
                size.append(size[s] + 1)  # viz: join
            place = kind[d].index(s)
            kind[d][place] = grown[s]
            teams[d][place].append(child)
    name = [0] * n
    for old, new in zip((c for t in teams[0] for c in t), first_day):
        name[old] = new
    return [[name[c] for t in day for c in t] for day in teams[1:]]


def main():
    data = list(map(int, sys.stdin.read().split()))
    plan = camp_plan(data[0], data[1], data[2:])
    print(len(plan))
    for day in plan:
        print(*day)


main()
