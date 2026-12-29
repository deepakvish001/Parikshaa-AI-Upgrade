# Args: seed routes trips days. Prints 3 route lists of different age and trips whose routes change with time.
import datetime
import random

seed, nr, nt, days = map(int, input().split())
rng = random.Random(seed)
end = datetime.date(2026, 11, 30)


def put(table, lo, hi, stamp):
    rows = []
    for r in range(lo, hi):
        if rng.random() < 0.05:
            continue
        for _ in range(1 + (rng.random() < 0.15)):
            u = stamp or (end - datetime.timedelta(days=rng.randint(3, 900))).isoformat()
            rows.append(f"('{r}', 'Route {r}', " + ("NULL" if rng.random() < 0.1 else f"'{u}'") + ")")
    print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows) + ";")


put("RT_MST", nr // 2, nr + nr // 2, None)
put("RT_MST_NEW", 1, nr, "2026-11-28")
put("RT_2019", 1, nr // 2 + nr // 4, "2019-04-01")
rows = []
for i in range(1, nt + 1):
    back = rng.choice([rng.randint(0, days), rng.randint(0, 40), 29, 30])
    lo = 1 if back > 60 else nr // 2 + rng.randint(0, nr // 4)
    hi = nr if back > 60 else nr + nr // 2 + 3
    r = "NULL" if rng.random() < 0.03 else f"'{rng.randint(lo, hi)}'"
    rows.append(f"({i}, '{end - datetime.timedelta(days=back)}', {r}, 'B-{rng.randint(1, 80)}')")
rows[0] = f"(1, '{end}', NULL, 'B-1')"
for i in range(0, nt, 500):
    print("INSERT INTO TRIP_LOG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
