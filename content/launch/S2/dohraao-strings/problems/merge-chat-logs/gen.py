# Args: seed n m [mode]. Prints one test: "n m", then n lines of the first log and m lines of the second,
# each "HH:MM name message" in time order. The total length of the lines stays at most 400000.
# Modes: random (default), ties (few different times, many equal across the logs), before (every time of the
#        first log is earlier than the second), after (every time of the first log is later), long (long messages
#        with many words).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
names = ["papa", "mummy", "riya", "chintu", "dadi", "nana", "meena", "sonu", "raju", "ayesha", "kabir", "pooja", "imran", "anu"]
vocab = ["ok", "haan", "nahi", "kal", "aaj", "school", "lunch", "photo", "bhejo", "good", "morning", "night", "sab",
         "ko", "ghar", "aa", "raha", "hoon", "match", "dekha", "kya", "scene", "hai", "chai", "pe", "milte", "hain",
         "traffic", "bahut", "late", "ho", "gaya", "sorry", "thanks", "happy", "birthday", "bhai", "didi", ":)", "!!", "10", "5pm"]
budget = 400000


def times(count, lo, hi):
    if mode == "ties":
        pool = sorted(rng.sample(range(lo, hi + 1), min(4, hi - lo + 1)))
        return sorted(rng.choice(pool) for _ in range(count))
    return sorted(rng.randint(lo, hi) for _ in range(count))


if mode == "before":
    ta, tb = times(n, 0, 700), times(m, 701, 1439)
elif mode == "after":
    ta, tb = times(n, 701, 1439), times(m, 0, 700)
else:
    ta, tb = times(n, 0, 1439), times(m, 0, 1439)


def message():
    k = rng.randint(4, 14) if mode == "long" else rng.randint(1, 6)
    words = [rng.choice(vocab) for _ in range(k)]
    sep = "  " if mode == "long" and rng.random() < 0.3 else " "
    return sep.join(words)[:80].strip()


left = n + m
used = 0


def line(t):
    global left, used
    left -= 1
    head = f"{t // 60:02d}:{t % 60:02d} {rng.choice(names)} "
    msg = message()
    if used + len(head) + len(msg) + left * 17 > budget:
        msg = rng.choice(["ok", "haan", "hmm"])
    used += len(head) + len(msg)
    return head + msg


out = [f"{n} {m}"] + [line(t) for t in ta] + [line(t) for t in tb]
print("\n".join(out))
