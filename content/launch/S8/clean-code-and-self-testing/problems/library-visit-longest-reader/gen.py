import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n mode [close people]
# mix | many (every line a new member, rescanning is n^2) | dupes (members send I again while inside)
# tie (many members with the same total, smallest id wins) | open (the winner never goes out)
# zero (every visit lasts 0 minutes, answer 0 0)
n, mode = A[1], A[2]
if mode == "many":
    close = 10**9
    print(n, close)
    for i in range(n):
        print("I", i, i + 1)
elif mode == "dupes":
    close = 10**9
    print(n, close)
    for i, t in enumerate(sorted(rng.randint(0, close) for _ in range(n))):
        print("O" if i % 50 == 49 else "I", t, rng.randint(1, 30))
elif mode == "tie":
    h = n // 2
    ids = rng.sample(range(1, 10**9), h)
    print(2 * h, 10**9)
    for m in ids:
        print("I", 5, m)
    for m in rng.sample(ids, h):
        print("O", 905, m)
elif mode == "open":
    close = 10**9
    print(n, close)
    star = rng.randint(1, 10**9)
    print("I", 0, star)
    for i in range(n - 1):
        print("IO"[i % 2], i + 1, star + 1 if star < 10**9 else 1)
elif mode == "zero":
    close = 10**9
    print(n, close)
    for i in range(n):
        t = i // 2 * 3 if i < n - 100 else close
        print("I" if i >= n - 100 else "IO"[i % 2], t, (i if i >= n - 100 else i // 2) + 1)
else:
    close, people = A[3], A[4]
    print(n, close)
    for t in sorted(rng.randint(0, close) for _ in range(n)):
        print(rng.choice("IO"), t, rng.randint(1, people))
