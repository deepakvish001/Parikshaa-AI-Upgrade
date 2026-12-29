q = int(input())
base, cap, limit = [int(x) for x in input().split()]
numbers = [int(x) for x in input().split()]
fulls = []
size = base
for _ in range(limit):
    fulls.append(size if size < cap else cap)
    size += size
clock, used = 0, 0
for _ in range(q - 2):
    name, *plan = input().split()
    plan = [p.split(":") for p in plan]
    plan = (plan + [plan[-1]] * limit)[:limit]
    final = [i for i, p in enumerate(plan) if p[0] in ("ok", "wrong", "barred")]
    last = final[0] if final else limit - 1
    begins = []
    for i in range(last + 1):
        if i > 0:
            clock += fulls[i - 1] * numbers[used % len(numbers)] // 100
            used += 1
        begins.append(str(clock))
        clock += int(plan[i][1])
    print(name, plan[last][0], "calls", " ".join(begins), "end", clock)
