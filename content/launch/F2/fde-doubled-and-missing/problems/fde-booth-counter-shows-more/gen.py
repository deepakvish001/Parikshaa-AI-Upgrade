# Args: seed rows booths. Prints INSERTs: crossings with unread tags, old booths without flags, cancelled rows.
import random
import sys

seed, n, b = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
booths = [(f"{rng.choice('NSEW')}{i}", rng.random() < 0.4) for i in range(1, b + 1)]
out = []
for i in range(1, n + 1):
    booth, old = rng.choice(booths)
    kind = rng.choice(["MILK", "STAFF", "MONTH", "TRIP", "TRIP", None, None])
    void = "Y" if rng.random() < 0.1 else (None if old else "N")
    toll = 0 if kind in ("MILK", "STAFF", "MONTH") else rng.choice([6500, 9000, 11000, 14500])
    q = lambda v: "NULL" if v is None else f"'{v}'"
    out.append(f"({i},{q(booth)},{q(kind)},{q(void)},{toll})")
for i in range(0, len(out), 400):
    print("INSERT INTO tb_cross VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
