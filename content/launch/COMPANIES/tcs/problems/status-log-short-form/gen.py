import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
letters = 'abcdefghijklmnopqrstuvwxyz'
def mix(ch, p):
    return ch.upper() if rng.random() < p else ch
out = []
if kind in ('large', 'largeruns'):
    total = 100000
    while len(out) < total:
        ch = rng.choice(letters)
        ln = rng.randint(1, 3) if kind == 'large' else rng.randint(1, 60)
        p = rng.choice([0, 0.02, 0.5])
        out.extend(mix(ch, p) for _ in range(ln))
    out = out[:total]
elif kind == 'onerun':
    out = ['q'] * 100000
elif kind == 'latecap':
    out = ['m'] * 100000
    out[-1] = 'M'
elif kind == 'flip':
    out = [('z' if i % 2 else 'Z') for i in range(100000)]
elif kind == 'alternate':
    out = ['ab'[i % 2] for i in range(100000)]
else:
    abc = {'two': 'ab', 'one': 'k', 'long': 'xy', 'small': 'abc'}.get(kind, 'abc')
    for _ in range(rng.randint(1, 5)):
        ch = rng.choice(abc)
        ln = rng.randint(8, 22) if kind == 'long' else rng.randint(1, 12)
        p = 0.05 if kind in ('long', 'one') else 0.3
        out.extend(mix(ch, p) for _ in range(ln))
print(''.join(out))
