q = int(input())
limit, *names = input().split()
limit = int(limit)
day = {name: [] for name in names}
for _ in range(q - 1):
    now, minutes = map(int, input().split())
    load = [sum(a <= now < b for a, b in day[name]) for name in names]
    fewest = min(load)
    if fewest == limit:
        print("full")
        continue
    name = names[load.index(fewest)]
    day[name].append((now, now + minutes))
    print(name)
