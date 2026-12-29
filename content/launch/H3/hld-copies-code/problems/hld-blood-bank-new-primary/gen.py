import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, s, kind = A[0], A[1], A[2], A[3]
pool = ["Agra", "Bhopal", "Cuttack", "Dhule", "Erode", "Fatehpur", "Gaya", "Hisar", "Indore"]
names = pool[:s]
rng.shuffle(names)
up, primary, out, k = set(names), names[0], [], 0
weights = {"calm": (45, 35, 5, 10, 5), "storm": (32, 28, 18, 18, 4), "tail": (45, 18, 14, 19, 4)}[kind]
logs, term, sizes = {x: [] for x in names}, 1, [1, 1, 2, 3, 8]


def promote():
    global primary, term
    live = [x for x in names if x in up]
    primary = max(live, key=lambda x: (logs[x][-1][0] if logs[x] else 0, len(logs[x]))) if live else None
    term += 1


while len(out) < m:
    what = rng.choices(["write", "copy", "crash", "back", "log"], weights)[0]
    if what == "write":
        k += 1
        out.append(f"write w{k}")
        if primary:
            logs[primary].append((term, k))
    elif what == "copy":
        others = [x for x in names if x in up and x != primary] or names
        x, n = rng.choice(others if rng.random() < 0.95 else names), rng.choice(sizes)
        out.append(f"copy {x} {n}")
        if primary and x in up and x != primary:
            a, b, c = logs[x], logs[primary], 0
            while c < min(len(a), len(b)) and a[c] == b[c]:
                c += 1
            logs[x] = b[:c + n]
    elif what == "crash":
        if not up or (len(up) == 1 and rng.random() < 0.7):
            continue
        x = primary if primary in up and rng.random() < 0.75 else rng.choice(sorted(up))
        up.remove(x)
        out.append(f"crash {x}")
        if x == primary:
            promote()
    elif what == "back":
        gone = [x for x in names if x not in up]
        if not gone:
            continue
        x = rng.choice(gone)
        up.add(x)
        out.append(f"back {x}")
        if primary is None:
            promote()
    else:
        out.append("log")
print(len(out) + 1)
print(*names)
print("\n".join(out))
