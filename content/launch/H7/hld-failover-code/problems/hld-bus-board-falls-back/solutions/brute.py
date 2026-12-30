q = int(input())
fresh, stale, pause = [int(x) for x in input().split()]
timetable = dict(word.split("=") for word in input().split())
calls = []  # (second, stop, answer), every call ever made
for _ in range(q - 2):
    now, stop, answer = input().split()
    now = int(now)

    def newest(limit):
        good = [(t, a) for t, s, a in calls if s == stop and a != "x" and now - t <= limit]
        return good[-1][1] if good else None

    made = 0
    if newest(fresh) is None and not any(a == "x" and now - t < pause for t, s, a in calls):
        calls.append((now, stop, answer))
        made = 1
    if newest(fresh) is not None:
        print(stop, newest(fresh), "fresh", made)
    elif newest(stale) is not None:
        print(stop, newest(stale), "stale", made)
    else:
        print(stop, timetable[stop], "default", made)
