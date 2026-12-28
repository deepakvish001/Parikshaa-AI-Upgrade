import sys
import math


def look_one(p, sigma, W, b, c):
    d = len(p)
    return [math.tanh(sum(p[i] * W[i][j] for i in range(d)) + b[j] + sigma * c[j]) for j in range(d)]


def walk(kind, p, sig, shakes, W, b, c):
    calls = 0
    for i in range(len(sig) - 1):
        now, after = sig[i], sig[i + 1]
        e = look_one(p, now, W, b, c)
        calls += 1
        if kind == 0:
            g = now * now - after * after
            q = [u - g * v / now for u, v in zip(p, e)]
            if after > 0:
                q = [u + math.sqrt(g) * z for u, z in zip(q, shakes[i])]
        else:
            drop = now - after
            q = [u - drop * v for u, v in zip(p, e)]
            if kind == 2 and after > 0:
                e2 = look_one(q, after, W, b, c)
                calls += 1
                q = [u - drop * (v + w) / 2 for u, v, w in zip(p, e, e2)]
        p = q
    return p, calls


def main():
    lines = [[float(v) for v in s.split()] for s in sys.stdin.read().split("\n") if s.strip()]
    at = 1
    for _ in range(int(lines[0][0])):
        n, d, m = (int(v) for v in lines[at])
        sig = lines[at + 1]
        at += 2
        x = lines[at:at + n]
        at += n
        W = lines[at:at + d]
        b, c = lines[at + d], lines[at + d + 1]
        at += d + 2
        z = lines[at:at + m * n]
        at += m * n
        calls = []
        for kind in range(3):
            for k in range(n):
                p, used = walk(kind, x[k], sig, z[k::n], W, b, c)
                print(" ".join("%.6f" % v for v in p))
            calls.append(used)
        print(*calls)


main()
