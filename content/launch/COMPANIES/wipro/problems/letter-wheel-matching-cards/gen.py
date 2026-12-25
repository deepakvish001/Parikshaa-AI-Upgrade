import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
def turn(word, k):
    return ''.join(chr((ord(c) - 97 + k) % 26 + 97) for c in word)
def mix(word):
    s = list(word)
    rng.shuffle(s)
    return ''.join(s)
def word_of(letters, length):
    return ''.join(rng.choice(letters) for _ in range(length))
def show(words):
    print(len(words))
    print('\n'.join(words))
if kind in ('family', 'wrap', 'ties', 'lone'):
    n = rng.randint(2, 30)
    if kind == 'lone':
        n = 1
    if kind == 'family':
        bases = [word_of('abc', rng.randint(1, 4)) for _ in range(rng.randint(1, 4))]
    elif kind == 'wrap':
        bases = [word_of('yzab', rng.randint(2, 4)) for _ in range(3)]
    else:
        bases = [''.join(rng.sample('abcxyz', rng.randint(2, 3))) * rng.randint(1, 2) for _ in range(3)]
    show([mix(turn(rng.choice(bases), rng.choice([0, 1, 2, 24, 25, 13]))) for _ in range(n)])
elif kind == 'random':
    show([word_of('abz', rng.randint(1, 3)) for _ in range(rng.randint(1, 30))])
elif kind == 'none':
    show(['a' * i + 'b' for i in range(1, rng.randint(3, 20))])
elif kind == 'large':
    bases = [word_of('abcdefghijklmnopqrstuvwxyz', 3) for _ in range(rng.randint(5, 2000))]
    show([mix(turn(rng.choice(bases), rng.randrange(26))) for _ in range(10**5)])
elif kind == 'largefew':
    bases = [word_of('abz', 30) for _ in range(20)]
    show([mix(turn(rng.choice(bases), rng.randrange(26))) for _ in range(10**4)])
elif kind == 'allmatch':
    show([chr(97 + rng.randrange(26)) for _ in range(10**5)])
elif kind == 'distinct':
    show([word_of('abcdefghijklmnopqrstuvwxyz', 3) for _ in range(10**5)])
elif kind == 'two':
    show([chr(97 + k) + chr(97 + (k + 1) % 26) for k in (rng.randrange(26) for _ in range(10**5))])
elif kind == 'manykeys':
    show([word_of('abcdefghijklmnopqrstuvwxyz', 10) for _ in range(3 * 10**4)])
elif kind == 'onelong':
    show([word_of('abcz', 3 * 10**5)])
elif kind == 'twolong':
    base = 'a' * 1 + 'b' * 11
    a = word_of('abcz', 149000)
    show([a, mix(turn(a, 7)), mix(base), mix('a' * 11 + 'b')])
