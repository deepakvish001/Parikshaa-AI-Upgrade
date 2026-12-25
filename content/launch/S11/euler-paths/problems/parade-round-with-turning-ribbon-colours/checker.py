import sys

def reject(why):
    print(why)
    sys.exit(1)

data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()[0]
got = open(sys.argv[3]).read().split()
if not got or got[0] != want:
    reject("wrong YES or NO")
m = int(data[1])
if want == "NO":
    if len(got) != 1:
        reject("extra output after NO")
    sys.exit(0)
try:
    order = [int(x) for x in got[1:]]
except ValueError:
    reject("not a number")
if len(order) != m or len(set(order)) != m or min(order) < 1 or max(order) > m:
    reject("every lane must appear exactly once")
lanes = [(data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
for k in range(m):
    if lanes[order[k] - 1][2] == lanes[order[k - 1] - 1][2]:
        reject("two lanes in a row have one colour")
a, b, _ = lanes[order[0] - 1]
for start, at in ((a, b), (b, a)):
    for i in order[1:]:
        u, v, _ = lanes[i - 1]
        if at == u:
            at = v
        elif at == v:
            at = u
        else:
            break
    else:
        if at == start:
            sys.exit(0)
reject("the lanes do not form a closed walk")
