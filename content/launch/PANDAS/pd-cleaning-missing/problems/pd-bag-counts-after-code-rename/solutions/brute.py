import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    ren = [(next(d), next(d)) for _ in range(int(next(d)))]
    sort_list = [(next(d), next(d)) for _ in range(int(next(d)))]
    bags = [next(d) for _ in range(int(next(d)))]
    counts = [0] * (len(bags) + 1)
    for _ in range(int(next(d))):
        code = next(d)
        for old, new in ren:
            if old == code:
                code = new
                break
        where = len(bags)
        for c, bag in sort_list:
            if c == code:
                where = bags.index(bag)
        counts[where] += 1
    print(*counts)
