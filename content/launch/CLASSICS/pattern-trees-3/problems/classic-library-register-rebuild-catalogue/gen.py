import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
top = 10**9
if kind == "tiny":
    pre = perm(n)
else:
    keys = sorted(rng.sample(range(1, top + 1), n))
    if kind == "big":
        keys = list(range(top - n + 1, top + 1))
    mode = kind.split("_")[0]
    if mode == "up":
        pre = keys[:]
    elif mode == "down":
        pre = keys[::-1]
    elif mode == "zig":
        pre = []
        a, b = 0, n - 1
        while a <= b:
            pre.append(keys[a])
            a += 1
            if a <= b:
                pre.append(keys[b])
                b -= 1
    else:
        pre = []
        todo = [(0, n - 1)]
        while todo:
            a, b = todo.pop()
            if a > b:
                continue
            if mode == "bal":
                m = (a + b) // 2
            else:
                m = rng.randint(a, b)
            pre.append(keys[m])
            todo.append((m + 1, b))
            todo.append((a, m - 1))
    if kind.endswith("_bad") and n >= 3:
        i = n - 1
        if mode == "up":
            pre[i], pre[i - 1] = pre[i - 1], pre[i]
            pre[i] = keys[0]
            pre = list(dict.fromkeys(pre))
            pre += [k for k in keys if k not in set(pre)]
            pre[-1], pre[1] = pre[1], pre[-1]
        elif mode == "down":
            pre = pre[1:] + pre[:1]
        else:
            j = rng.randrange(1, n)
            k = rng.randrange(1, n)
            pre[j], pre[k] = pre[k], pre[j]
    elif kind.endswith("_late") and n >= 4:
        pre = keys[1:-1] + [keys[-1], keys[0]]
print(len(pre))
print(*pre)
