import sys


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
a, b, m, k = data[:4]
games = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != m + 1:
    no(f"expected {m + 1} integers, got {len(out)}")
load = {}
for x, y in games:
    load["N", x] = load.get(("N", x), 0) + 1
    load["W", y] = load.get(("W", y), 0) + 1
best = max(max(load.values()), (m + k - 1) // k)
days = out[0]
busy = set()
held = {}
for (x, y), d in zip(games, out[1:]):
    if not 1 <= d <= days:
        no("a day is out of range")
    if ("N", x, d) in busy:
        no(f"player {x} of Nagpur has two games on day {d}")
    if ("W", y, d) in busy:
        no(f"player {y} of Wardha has two games on day {d}")
    busy.add(("N", x, d))
    busy.add(("W", y, d))
    held[d] = held.get(d, 0) + 1
    if held[d] > k:
        no(f"day {d} has more than {k} games")
if days > best:
    no(f"{days} days, but {best} are enough")
if days < best:
    no("fewer days than the proven limit: the judge must be checked")
