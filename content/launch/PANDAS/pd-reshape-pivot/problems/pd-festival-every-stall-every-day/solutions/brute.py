import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    n = int(next(d))
    total = {}
    stalls = set()
    days = set()
    for _ in range(n):
        s = next(d)
        day = int(next(d))
        money = int(next(d))
        stalls.add(s)
        days.add(day)
        total[(s, day)] = total.get((s, day), 0) + money
    print(len(stalls) * len(days))
    for s in sorted(stalls):
        for day in sorted(days):
            print(s, day, total.get((s, day), 0))
