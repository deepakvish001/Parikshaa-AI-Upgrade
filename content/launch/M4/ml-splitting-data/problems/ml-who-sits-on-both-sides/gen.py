import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(1, n)
    b = n if kind == "full" else rng.randint(1, n)
    many = max(2, (a + b) // 4)
    if kind == "all":
        people = [rng.randint(0, 9) for _ in range(2)]
        train = people + [rng.choice(people) for _ in range(a)]
        train = train[:n] if n >= 2 else people
        test = [rng.choice(people) for _ in range(b)]
    elif kind == "none":
        train = [2 * rng.randint(0, 500000000) for _ in range(a)]
        test = [2 * rng.randint(0, 499999999) + 1 for _ in range(b)]
    elif kind == "near":
        train = [rng.randint(0, 6) for _ in range(a)]
        test = [rng.randint(3, 12) for _ in range(b)]
    else:
        people = [rng.randint(0, 1000000000) for _ in range(many)]
        train = [rng.choice(people) for _ in range(a)]
        test = [rng.choice(people) for _ in range(b)]
    known = set(train)
    plan = {w: rng.randint(0, 9) for w in set(test)}
    truth = [plan[w] for w in test]
    guess = [y if rng.random() < (0.95 if w in known else 0.4) else rng.randint(0, 9) for w, y in zip(test, truth)]
    out.append("%d %d" % (len(train), b))
    out += [" ".join(map(str, row)) for row in (train, test, truth, guess)]
print("\n".join(out))
