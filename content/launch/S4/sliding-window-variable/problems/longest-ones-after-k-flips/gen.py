# Args: seed n k p mode. Prints one test: "n k", then the attendance string s of n characters 0/1.
# An input of n = 2 * 10^5 characters is about 200 KB, well under the 900 KB cap.
# k:
#   a number - k is that number (capped at n)
#   zeros    - k is the number of 0s in s (every 0 can be changed, the answer is n)
#   zeros-1  - 1 change short of that
#   half     - half the number of 0s
# p is the chance (in percent) that a day is 1.
# Modes:
#   random - every day is 1 with chance p
#   blocks - runs of 1s and 0s with random lengths 1..50, the 1-runs chosen with chance p
import random
import sys

args = sys.stdin.readline().split()
seed, n, karg, p = int(args[0]), int(args[1]), args[2], int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "blocks":
    s = []
    while len(s) < n:
        ch = "1" if rng.randint(1, 100) <= p else "0"
        s.extend(ch * rng.randint(1, 50))
    s = s[:n]
else:
    s = ["1" if rng.randint(1, 100) <= p else "0" for _ in range(n)]
zeros = s.count("0")
if karg == "zeros":
    k = zeros
elif karg == "zeros-1":
    k = max(0, zeros - 1)
elif karg == "half":
    k = zeros // 2
else:
    k = min(n, int(karg))
print(n, k)
print("".join(s))
