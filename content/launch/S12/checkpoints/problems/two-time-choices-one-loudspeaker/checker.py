import sys

data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()


def fail(why):
    print(why)
    sys.exit(1)


n = int(data[0])
if not out or out[0] not in ("YES", "NO"):
    fail("expected YES or NO")
if out[0] == "NO":
    if len(out) != 1:
        fail("extra output after NO")
    if want[0] != "NO":
        fail("a plan exists")
    sys.exit(0)
if len(out) != 2 or len(out[1]) != n or set(out[1]) - {"1", "2"}:
    fail("expected a string of n characters 1 or 2")
chosen = []
for i in range(n):
    s = int(data[1 + 3 * i] if out[1][i] == "1" else data[2 + 3 * i])
    chosen.append((s, s + int(data[3 + 3 * i])))
chosen.sort()
for a, b in zip(chosen, chosen[1:]):
    if a[1] > b[0]:
        fail("two announcements overlap")
if want[0] == "NO":
    fail("the judge found no plan but this one is valid")
