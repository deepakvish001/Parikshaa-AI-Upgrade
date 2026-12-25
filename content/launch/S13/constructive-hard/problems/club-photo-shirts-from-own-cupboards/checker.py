import sys


def no(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, m = data[:2]
pairs = [(data[2 + 2 * i] - 1, data[3 + 2 * i] - 1) for i in range(m)]
at = 2 + 2 * m
own = []
for _ in range(n):
    own.append(set(data[at + 1:at + 1 + data[at]]))
    at += 1 + data[at]
count = [0] * n
for x, y in pairs:
    count[x] += 1
    count[y] += 1
# proven: impossible only with equal sets for all, no spare colour, and a full club or an odd ring
hopeless = (
    all(len(own[i]) == count[i] and own[i] == own[0] for i in range(n))
    and (count[0] == n - 1 or (count[0] == 2 and n % 2 == 1))
)
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if out == [-1]:
    if hopeless:
        sys.exit(0)
    no("-1 is printed, but there is a way")
if len(out) != n:
    no(f"expected {n} colours, got {len(out)}")
for i in range(n):
    if out[i] not in own[i]:
        no(f"member {i + 1} does not own colour {out[i]}")
for x, y in pairs:
    if out[x] == out[y]:
        no(f"rivals {x + 1} and {y + 1} match")
if hopeless:
    no("a way where none should exist: the judge must be checked")
