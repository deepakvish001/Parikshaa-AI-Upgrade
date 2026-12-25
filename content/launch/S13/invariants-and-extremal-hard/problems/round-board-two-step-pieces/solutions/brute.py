import sys


def solve(s, t):
    n = len(s)
    level, seen, slides = [s], {s}, 0
    while level:
        if t in seen:
            return slides
        after = []
        for u in level:
            for i in range(n):
                if u[i] != "1":
                    continue
                for step in (1, -1):
                    a, b = (i + step) % n, (i + 2 * step) % n
                    if u[a] == "0" and u[b] == "0":
                        v = list(u)
                        v[i], v[b] = "0", "1"
                        v = "".join(v)
                        if v not in seen:
                            seen.add(v)
                            after.append(v)
        level = after
        slides += 1
    return -1


data = sys.stdin.read().split()
for i in range(int(data[0])):
    print(solve(data[1 + 2 * i], data[2 + 2 * i]))
