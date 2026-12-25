# Args: seed n mode A [k]. Prints one test: "n", then the string s of n lowercase letters.
# A is the number of letters used (the first A letters, 1..26).
# mode (the string):
#   rand    - every letter random among the first A letters
#   same    - every letter 'a': n distinct mirror words, a, aa, ..., and about n^2 / 4 palindromes by position
#   period  - a random block of k letters (among the first A) repeated: many long palindromes when the block
#             is itself a palindrome or k is small
#   mirror  - a random palindrome of length n (first half random among A letters, then mirrored)
#   fib     - the Fibonacci word over a, b (a, ab, aba, abaab, ...): rich in palindromes
#   zimin   - a, aba, abacaba, ... with A letters, cut to n: n distinct letters' worth of nested palindromes
#   thue    - the Thue-Morse word over a, b (breaks string hashing that overflows modulo 2^64)
#   cycle   - a b c ... (A letters) repeated: only the A single letters are mirror words when A >= 3
#   spikes  - long runs of 'a' with 1 other letter between runs: many long palindromes that differ
#   pals    - random palindromes of random length (up to k) glued together
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
A = int(args[3]) if len(args) > 3 else 26
k = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
ALPHA = "abcdefghijklmnopqrstuvwxyz"
pool = ALPHA[:A]


def rand_pal(m):
    half = [rng.choice(pool) for _ in range(m // 2)]
    mid = [rng.choice(pool)] if m % 2 else []
    return half + mid + half[::-1]


if mode == "rand":
    s = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    s = ["a"] * n
elif mode == "period":
    block = [rng.choice(pool) for _ in range(k)]
    s = [block[i % k] for i in range(n)]
elif mode == "mirror":
    s = rand_pal(n)
elif mode == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = list(b[:n])
elif mode == "zimin":
    w = "a"
    i = 1
    while len(w) < n:
        w = w + pool[i % A] + w
        i += 1
    s = list(w[:n])
elif mode == "thue":
    # the Thue-Morse word abbabaab...: a block of 2^10 or more letters and its swapped copy get the same
    # polynomial hash modulo 2^64, for every odd base
    s = ["ab"[bin(i).count("1") % 2] for i in range(n)]
elif mode == "cycle":
    s = [pool[i % A] for i in range(n)]
elif mode == "spikes":
    s = []
    while len(s) < n:
        s.extend(["a"] * rng.randint(1, k))
        s.append(rng.choice(pool[1:]) if A > 1 else "b")
    s = s[:n]
elif mode == "pals":
    s = []
    while len(s) < n:
        s.extend(rand_pal(rng.randint(1, k)))
    s = s[:n]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + "".join(s) + "\n")
