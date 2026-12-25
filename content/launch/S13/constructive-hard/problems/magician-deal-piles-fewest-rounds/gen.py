import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, p, kind, g = A[1], A[2], A[3], A[4]
if kind == "random":
    deck = perm(n)
else:
    # g blocks of neighbouring values
    cuts = sorted(rng.sample(range(1, n), g - 1))
    ends = [0] + cuts + [n]
    blocks = [list(range(ends[i] + 1, ends[i + 1] + 1)) for i in range(g)]
    if kind == "even":
        # exactly g groups for an even number of rounds
        deck = [card for b in reversed(blocks) for card in b]
    elif kind == "odd":
        # exactly g groups for an odd number of rounds
        deck = [card for b in blocks for card in reversed(b)]
    else:
        # the blocks are mixed, each keeps its own order (mixeven) or the reverse (mixodd)
        who = [i for i in range(g) for _ in blocks[i]]
        rng.shuffle(who)
        if kind == "mixeven":
            for b in blocks:
                b.reverse()
        deck = [blocks[i].pop() for i in who]
print(n, p)
print(*deck)
