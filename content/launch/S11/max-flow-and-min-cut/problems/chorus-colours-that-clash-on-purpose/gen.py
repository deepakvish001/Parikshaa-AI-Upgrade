import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
BIG = 10**6
if kind in ('random', 'ties', 'nobonus', 'bonus', 'line', 'dot', 'nolikes'):
    if kind == 'line':
        r, c = 2, rng.randint(4, 6)
        if rng.random() < 0.5:
            r, c = c, r
    elif kind == 'dot':
        r, c = 2, 2
    else:
        r, c = rng.choice([(2, 2), (2, 3), (3, 2), (3, 3), (2, 4), (3, 4), (4, 3), (2, 5)])
    like = {'ties': (0, 1), 'nolikes': (0, 0), 'bonus': (0, 9)}.get(kind, (0, 30))
    tie = {'ties': (0, 1), 'nobonus': (0, 0), 'bonus': (5, 20)}.get(kind, (0, 15))
else:
    r = c = 30
    like, tie = (0, BIG), (0, BIG // 3)
    if kind == 'heavy':
        like, tie = (BIG - 5, BIG), (BIG - 5, BIG)
    if kind == 'strong':
        like, tie = (0, BIG), (BIG // 8, BIG // 2)
    if kind == 'weak':
        like, tie = (0, BIG), (0, BIG // 8)
    if kind == 'thin':
        r, c = 2, 30
print(r, c)
W = [[rng.randint(*like) for _ in range(c)] for _ in range(r)]
R = [[rng.randint(*like) for _ in range(c)] for _ in range(r)]
if kind == 'halves':
    W = [[BIG if j < c // 2 else 0 for j in range(c)] for _ in range(r)]
    R = [[BIG - W[i][j] for j in range(c)] for i in range(r)]
for row in W + R:
    print(*row)
for _ in range(r):
    print(*[rng.randint(*tie) for _ in range(c - 1)])
for _ in range(r - 1):
    print(*[rng.randint(*tie) for _ in range(c)])
