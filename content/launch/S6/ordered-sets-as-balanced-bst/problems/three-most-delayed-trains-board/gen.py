# Args: seed q trains mmax style (0 mixed, 1 delays then boards, 2 ties, 3 arrive and return,
# 4 leaders arrive, 5 climbing trains)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, trains, mmax, style = A[1], A[2], A[3], A[4]
print(q)


def shaped(k):
    half = q // 2
    if style == 2:
        # every delay is one minute and trains come in falling number order: the tie rule decides
        if k % 4 == 3:
            return "board"
        return "delay %d %d" % (trains - (k // 4 * 3 + k % 4) % trains, mmax)
    if style == 3:
        # few trains that keep arriving and coming back from zero
        r = rng.random()
        if r < 0.25:
            return "board"
        if r < 0.5:
            return "arrive %d" % rng.randint(1, trains)
        return "delay %d %d" % (rng.randint(1, trains), rng.randint(1, mmax))
    if style == 4:
        # many trains tracked, then the leaders arrive one by one
        if k < half:
            return "delay %d %d" % (k + 1, 1 + (half - k) * mmax // (half + 1))
        if k % 2:
            return "board"
        return "arrive %d" % ((k - half) // 2 + 1)
    # style 5: many trains tracked, then three weak ones climb past the leaders again and again
    if k < half:
        return "delay %d %d" % (k + 1, rng.randint(1, mmax // 2))
    if k % 2:
        return "board"
    return "delay %d %d" % (1 + rng.randrange(8), mmax)


if style >= 2:
    for k in range(q):
        print(shaped(k))
    sys.exit()

for k in range(q):
    r = rng.random()
    if style == 1:
        if k < q // 2:
            print("delay", k % trains + 1, rng.randint(1, mmax))
        else:
            print("board")
    elif k == q - 1 or r < 0.25:
        print("board")
    elif r < 0.4:
        print("arrive", rng.randint(1, trains))
    else:
        print("delay", rng.randint(1, trains), rng.randint(1, mmax))
