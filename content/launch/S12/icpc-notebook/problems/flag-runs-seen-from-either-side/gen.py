import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

total, kind = A[1], A[2]
def word(k, letters):
    return "".join(rng.choice(letters) for _ in range(k))
ropes = []
if kind == "one":
    ropes = [word(total, "ab")]
elif kind == "abc":
    ropes = [word(total, "abc")]
elif kind == "all":
    ropes = [word(total, "abcdefghijklmnopqrstuvwxyz")]
elif kind == "same":
    ropes = ["a" * total]
elif kind == "period":
    ropes = [("abc" * total)[:total]]
elif kind == "mirror":
    w = word(total // 2, "abc")
    ropes = [w, w[::-1]]
elif kind == "palin":
    w = word(total // 2, "ab")
    ropes = [w + w[::-1]]
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < total:
        a, b = b, b + a
    ropes = [b[:total]]
elif kind == "twos":
    ropes = [word(2, "abc") for _ in range(min(10**4, total // 2))]
else:
    left = total
    while left > 0 and len(ropes) < 10**4:
        k = min(left, rng.randint(1, 6))
        ropes.append(word(k, "ab" if kind == "many" else "abc"))
        left -= k
ropes = [r for r in ropes if r] or ["a"]
print(len(ropes))
for r in ropes:
    print(r)
