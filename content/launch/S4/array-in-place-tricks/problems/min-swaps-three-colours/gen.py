# Args: seed n mode [k]. Prints one test: n, then the jar types a[1..n], each 1, 2 or 3.
# Every type is 1 digit, so n = 4 * 10^5 (the stated limit) is about 800 KB and fits the 900 KB cap.
# mode (the shelf):
#   rand    - every jar type uniform in 1..3
#   skew    - type 1 with k percent, types 2 and 3 share the rest
#   sorted  - already sorted, random counts (answer 0)
#   same    - every jar has type k (answer 0)
#   near    - sorted, then k random swaps of 2 jars (mostly 2-cycles)
#   rev     - sorted with random counts, then reversed
#   cyc     - equal counts, zone 1 full of 2s, zone 2 full of 3s, zone 3 full of 1s: only 3-cycles
#             (answer 2n/3); every greedy scan for a "perfect partner" walks to the end of the shelf
#   cycrev  - the other direction: zone 1 full of 3s, zone 2 full of 1s, zone 3 full of 2s
#   two     - only the types 1 and k (k = 2 or 3), random
#   mix     - sorted, then k random 3-cycles and k random 2-cycles between the zones, then shuffled
#             inside each zone
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
k = int(args[3]) if len(args) > 3 else 1
rng = random.Random(seed)


def rand_counts():
    x, y = sorted([rng.randint(0, n), rng.randint(0, n)])
    return [x, y - x, n - y]


def sorted_shelf(cnt):
    return [1] * cnt[0] + [2] * cnt[1] + [3] * cnt[2]


if mode == "rand":
    a = [rng.randint(1, 3) for _ in range(n)]
elif mode == "skew":
    a = [1 if rng.randrange(100) < k else rng.randint(2, 3) for _ in range(n)]
elif mode == "sorted":
    a = sorted_shelf(rand_counts())
elif mode == "same":
    a = [k] * n
elif mode == "near":
    a = sorted_shelf(rand_counts())
    for _ in range(k):
        i, j = rng.randrange(n), rng.randrange(n)
        a[i], a[j] = a[j], a[i]
elif mode == "rev":
    a = sorted_shelf(rand_counts())[::-1]
elif mode in ("cyc", "cycrev"):
    t = n // 3
    cnt = [t, t, n - 2 * t]
    zones = [cnt[0], cnt[1], cnt[2]]
    if mode == "cyc":
        # zone 1 gets 2s, zone 2 gets 3s, zone 3 gets 1s (and the extra jars of type 3 stay home)
        a = [2] * zones[0] + [3] * zones[1] + [1] * t + [3] * (zones[2] - t)
    else:
        a = [3] * zones[0] + [1] * zones[1] + [2] * t + [3] * (zones[2] - t)
elif mode == "two":
    a = [rng.choice([1, k]) for _ in range(n)]
elif mode == "mix":
    cnt = rand_counts()
    a = sorted_shelf(cnt)
    start = [0, cnt[0], cnt[0] + cnt[1]]
    pos = [list(range(start[z], start[z] + cnt[z])) for z in range(3)]
    for z in range(3):
        rng.shuffle(pos[z])
    for _ in range(k):
        if all(pos[z] for z in range(3)):
            i, j, l = pos[0].pop(), pos[1].pop(), pos[2].pop()
            a[i], a[j], a[l] = a[j], a[l], a[i]
        z1, z2 = rng.sample(range(3), 2)
        if pos[z1] and pos[z2]:
            i, j = pos[z1].pop(), pos[z2].pop()
            a[i], a[j] = a[j], a[i]
    for z in range(3):
        seg = a[start[z]:start[z] + cnt[z]]
        rng.shuffle(seg)
        a[start[z]:start[z] + cnt[z]] = seg
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
