import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, keys, before, size, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, count, live, cursor = [], 0, {}, 0


def change():
    global count
    count += 1
    key = rng.randint(1, keys)
    if rng.random() < (0.45 if kind == "deletes" else 0.25):
        if live and rng.random() < 0.8:
            key = rng.choice(sorted(live))
        live.pop(key, None)
        out.append(f"del {key}")
    else:
        live[key] = 1
        out.append(f"put {key} {rng.randint(1, 99)}")


for _ in range(before):
    change()
out.append("start")
begin = count
ended, pages, road, sent, moved = False, 0, [], set(), False
while len(out) < m or not moved:
    late = len(out) >= m
    x = rng.random()
    if x < 0.4 and not late:
        change()
    elif x < 0.6 and not ended:
        rest = sorted(k for k in live if k > cursor)[:size]
        out.append(f"read {size}")
        pages += 1
        road.append(pages)
        ended = len(rest) < size
        cursor = rest[-1] if rest else cursor
    elif x < 0.7 and road:
        out.append(f"land {road.pop(rng.randrange(len(road)))}")
    elif x < 0.72 and pages and not road:
        out.append(f"land {rng.randint(1, pages)}")
    elif x < 0.95 and count > begin:
        n = rng.randint(begin + 1, count)
        if rng.random() < 0.7:
            n = rng.randint(max(begin + 1, count - 4), count)
        out.append(f"send {n}")
        sent.add(n)
    elif x < 0.96:
        out.append("show")
    if ended and not road and rng.random() < (0.9 if late else 0.05):
        out.append("switch")
        gone = [n for n in range(begin + 1, count + 1) if n not in sent]
        moved = not gone
        if gone and rng.random() < 0.6:
            rng.shuffle(gone)
            for n in gone:
                out.append(f"send {n}")
                sent.add(n)
            out.append("switch")
            moved = True
    elif rng.random() < 0.02 and not ended:
        out.append("switch")
    if moved:
        break
out.append("show")
final = count
for _ in range(rng.randint(2, 8) if m < 200 else 60):
    x = rng.random()
    if x < 0.35:
        change()
    elif x < 0.6:
        out.append(f"land {rng.randint(1, pages)}")
    elif final > begin:
        out.append(f"send {rng.randint(begin + 1, final)}")
out.append("show")
print(len(out))
print("\n".join(out))
