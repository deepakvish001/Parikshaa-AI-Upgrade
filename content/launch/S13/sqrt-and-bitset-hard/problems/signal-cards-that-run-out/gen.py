import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, span, wishes, mix, few = A[1], A[2], A[3], A[4], A[5], A[6], A[7]
# span: how long cards live, wishes: percent of wishes, mix: how many cards make a wish, few: signals of the cards (0: all)
print(n, q)
pool = rng.sample(range(1, n + 1), few) if few else list(range(1, n + 1))
cards = []
for now in range(1, q + 1):
    if now == q or (cards and rng.randint(1, 100) <= wishes):
        wish = set()
        if cards and rng.random() < 0.85:
            for _ in range(8):
                end, card = cards[-rng.randint(1, min(len(cards), span + 2))]
                if end >= now and mix > 0:
                    more = wish ^ set(card)
                    if len(more) <= 9:
                        wish = more
                        mix -= 1
            mix = A[6]
        if not wish:
            wish = set(rng.sample(pool, rng.randint(1, min(9, len(pool), 1 + now % 4))))
        wish = list(wish)
        rng.shuffle(wish)
        print(2, len(wish), *wish)
        continue
    if kind == "rise":
        end = now + span
    elif kind == "fall":
        end = max(now, 2 * span - now) if now < 2 * span else now + rng.randint(0, span)
    elif kind == "same":
        end = max(now, q * 2 // 3)
    elif kind == "waves":
        end = max(now, (now // span + 1) * span + rng.choice([-1, 0, 0, 1]))
    elif kind == "far":
        end = 10**6 - rng.randint(0, span)
    elif kind == "brief":
        end = now + (rng.randint(0, 3) if rng.random() < 0.6 else span)
    else:
        end = now + rng.randint(0, span)
    if kind == "rise" and rng.random() < 0.5 and len(pool) == n:
        s = rng.randint(1, n - 2)
        card = [s, s + 1, s + 2]
    else:
        card = rng.sample(pool, 3)
    cards.append((end, card))
    print(1, end, *card)
