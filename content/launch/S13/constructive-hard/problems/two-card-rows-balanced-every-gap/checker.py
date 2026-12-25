import sys


def no(why):
    print(why)
    sys.exit(1)


k, fixed = open(sys.argv[1]).read().split()
k = int(k)
n = 2 ** k
rows = open(sys.argv[3]).read().split()
if len(rows) != 2:
    no(f"expected 2 rows, got {len(rows)}")
for row in rows:
    if len(row) != n:
        no(f"a row must have {n} cards")
    if row.strip("RB"):
        no("a row may have only the letters R and B")
for at, c in zip([0] + [2 ** i for i in range(k)], fixed):
    if rows[0][at] != c:
        no(f"the card at place {at + 1} must be {c}")
bits = [int(row.replace("R", "0").replace("B", "1"), 2) for row in rows]
for d in range(1, n):
    mask = (1 << (n - d)) - 1
    differ = sum(bin((x ^ (x >> d)) & mask).count("1") for x in bits)
    if differ != n - d:
        no(f"gap {d}: {differ} of {2 * (n - d)} pairs have different colours")
