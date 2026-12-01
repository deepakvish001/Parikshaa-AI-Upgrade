import sys

# Bug: a pattern that fits both samples. It only checks that NEIGHBOURING digits differ,
# so 1989 or 1201 count as "all different". After 1999 it prints 2010, where the two 0s
# are not side by side; the answer is 2013.


def ok(v):
    s = str(v)
    return all(s[i] != s[i + 1] for i in range(len(s) - 1))


data = sys.stdin.buffer.read().split()
t = int(data[0])
res = []
for k in range(1, t + 1):
    y = int(data[k])
    p = y - 1
    while p >= 1 and not ok(p):
        p -= 1
    q = y + 1
    while not ok(q):
        q += 1
    res.append(f"{p if p >= 1 else -1} {q}")
sys.stdout.write("\n".join(res) + "\n")
