import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   wrap  : only A and Z, one step apart round the wheel
#   shift : b is a without its first tile plus one new tile at the end
#   far   : letters 13 apart with K = 1, hanging and taking down beats turning
#   short : one tile against a thousand
#   same  : both boards are equal, the answer is 0
#   gaps  : b is a with many tiles removed
if isinstance(A[1], str):
    aim = A[1]
    AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    n = 1000
    a = "".join(rng.choice(AZ) for _ in range(n))
    if aim == "wrap":
        K = 100
        a = "".join(rng.choice("AZ") for _ in range(n))
        b = "".join(rng.choice("AZ") for _ in range(n))
    elif aim == "shift":
        K = 9
        b = a[1:] + rng.choice(AZ)
    elif aim == "far":
        K = 1
        a = "".join(rng.choice("AB") for _ in range(n))
        b = "".join(rng.choice("NO") for _ in range(n))
    elif aim == "short":
        K = 100
        a = rng.choice(AZ)
        b = "".join(rng.choice(AZ) for _ in range(n))
    elif aim == "same":
        K = 1
        b = a
    else:
        K = 37
        b = "".join(c for c in a if rng.random() < 0.6)
    print(K)
    print(a)
    print(b)
    sys.exit(0)

K, n, m, k = A[1], A[2], A[3], A[4]
letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[:k] if k else "ABYZ"
print(K)
print("".join(rng.choice(letters) for _ in range(n)))
print("".join(rng.choice(letters) for _ in range(m)))
