import sys

data = list(map(int, open(sys.argv[1]).read().split()))
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()


def fail(why):
    print(why)
    sys.exit(1)


n = data[0]
if expected == ["-1"] or got == ["-1"]:
    if got != expected:
        fail("-1 is wrong here" if got == ["-1"] else "no order exists, print -1")
    sys.exit(0)
if len(got) != n:
    fail("wrong number of telescopes")
flag = data[1:n + 1]
near = [[] for _ in range(n)]
for k in range(n):
    u, v = data[n + 1 + 2 * k] - 1, data[n + 2 + 2 * k] - 1
    near[u].append(v)
    near[v].append(u)
packed = [False] * n
for word in got:
    if not word.isdigit() or not 1 <= int(word) <= n:
        fail("not a telescope number")
    i = int(word) - 1
    if packed[i]:
        fail("a telescope is packed twice")
    if not flag[i]:
        fail("a telescope is packed with its flag down")
    packed[i] = True
    for j in near[i]:
        flag[j] ^= 1
