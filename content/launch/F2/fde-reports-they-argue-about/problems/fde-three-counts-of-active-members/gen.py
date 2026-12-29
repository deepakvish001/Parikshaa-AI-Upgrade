# Args: seed members swipes. Prints members of a few gyms and their door swipes, with many dates around the edges of June.
import random
import sys

seed, n, swipes = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
gyms = ['Baner', 'Kothrud', 'Aundh', 'Wakad', 'Hadapsar', 'Viman Nagar']
ends = ['NULL', "'2026-05-31'", "'2026-06-29'", "'2026-06-30'", "'2026-07-01'", "'2026-12-31'"]
opens = ['NULL', "'2026-05-31'", "'2026-06-01'", "'2026-06-17'", "'2026-06-30'"]
rows = [f"({1000 + i}, '{rng.choice(gyms)}', '{rng.choice('MMMMTS')}', {rng.choice(ends)}, {rng.choice(opens)})" for i in range(n)]
days = ['2026-05-30', '2026-05-31', '2026-06-01', '2026-06-08', '2026-06-19', '2026-06-30']
log = []
for i in range(1, swipes + 1):
    who = 1000 + rng.randrange(n + 5)
    at = f"{rng.choice(days)} {rng.randint(5, 22):02d}:{rng.randrange(60):02d}"
    log.append(f"({i}, {who}, '{at}', '{rng.choice(['OK', 'OK', 'OK', 'NO'])}')")
for name, part in (('members', rows), ('door_log', log)):
    for i in range(0, len(part), 250):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(part[i:i + 250]) + ";")
