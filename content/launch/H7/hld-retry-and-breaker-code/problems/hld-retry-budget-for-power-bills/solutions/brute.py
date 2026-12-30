q = int(input())
percent, spare, window = [int(x) for x in input().split()]
diary, stopped = [], set()
for _ in range(q - 1):
    kind, now, name = input().split()
    now = int(now)
    if kind == "pay":
        diary.append(("first", now))
    elif name not in stopped:
        young = [what for what, t in diary if t > now - window]
        share = 0
        while (share + 1) * 100 <= young.count("first") * percent:
            share += 1
        if young.count("retry") + 1 <= share or young.count("retry") + 1 <= spare:
            diary.append(("retry", now))
            print(name, "retry")
        else:
            stopped.add(name)
            print(name, "stop")
