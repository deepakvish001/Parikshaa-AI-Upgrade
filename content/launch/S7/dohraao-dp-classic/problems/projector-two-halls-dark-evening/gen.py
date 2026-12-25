import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   nomove : k = 0 and hall 2 is the better one
#   full   : every evening pays the most, the total passes 32 bits
#   spikes : small gains tempt early moves, one later stretch pays far more
#   short  : k is far larger than the number of evenings needs
#   flip   : the good hall changes every evening, so moving every time earns nothing
#   late   : one move is worth it only for the last evenings
if isinstance(A[1], str):
    aim = A[1]
    n, k = 10000, 50
    if aim == "nomove":
        k = 0
        x = [rng.randint(0, 500000) for _ in range(n)]
        y = [rng.randint(400000, 1000000) for _ in range(n)]
    elif aim == "full":
        x = [1000000] * n
        y = [1000000] * n
    elif aim == "spikes":
        k = 2
        x = [1000] * n
        y = [1001 if i < 5000 and i % 50 == 0 else 0 for i in range(n)]
        y[7000:8000] = [rng.randint(900000, 1000000) for _ in range(1000)]
    elif aim == "short":
        n = 12
        x = [rng.randint(0, 1000000) for _ in range(n)]
        y = [rng.randint(0, 1000000) for _ in range(n)]
    elif aim == "flip":
        x = [1000000 if i % 2 == 0 else 0 for i in range(n)]
        y = [1000000 - v for v in x]
    else:
        k = 1
        x = [rng.randint(100, 200) for _ in range(n)]
        y = [0] * (n - 3) + [1000000] * 3
    print(n, k)
    print(*x)
    print(*y)
    sys.exit(0)

n, k, hi, block = A[1], A[2], A[3], A[4]
x, y = [], []
for i in range(n):
    good = (i // block) % 2 if block else rng.randint(0, 1)
    big, small = rng.randint(hi // 2, hi), rng.randint(0, hi // 5)
    x.append(small if good else big)
    y.append(big if good else small)
print(n, k)
print(*x)
print(*y)
