# Args: seed n mode. Prints one test: "n", then the n column heights h[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and h[i] <= 10^9, but 2 * 10^5 heights of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit
# heights (or only a few tall columns among 1-digit ones, modes spikes/endsbig), and the tests where
# every height is large ("big") stop at 7.5 * 10^4 columns.
# mode (the heights):
#   digit    - random in 0..9
#   small    - random in 0..20
#   big      - random in 0..10^9
#   inc      - non-decreasing 1-digit heights: no water at all
#   dec      - non-increasing 1-digit heights: no water at all
#   mountain - 1 peak in the middle (at most 9999), lower on both sides: no water
#   valley   - tall ends, a low middle: almost every column holds water
#   zigzag   - 9, 0, 9, 0, ...: 1 pool between every pair of 9s
#   spikes   - 1-digit heights with a few tall columns (up to 10^9) at random places inside;
#              water only between the spikes, nothing outside the outer spikes
#   peakleft - the tallest column near the left end, a lower one near the right end, low
#              heights between and beyond: the global maximum is not the water level
#   zeros    - every height is 0
#   equal    - every height is the same random value
#   endsbig  - h[1] = h[n] = 10^9, 1-digit heights between: the largest totals (about 2 * 10^14)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "digit"
rng = random.Random(seed)
B = 10**9

if mode == "digit":
    h = [rng.randint(0, 9) for _ in range(n)]
elif mode == "small":
    h = [rng.randint(0, 20) for _ in range(n)]
elif mode == "big":
    h = [rng.randint(0, B) for _ in range(n)]
elif mode == "inc":
    h = sorted(rng.randint(0, 9) for _ in range(n))
elif mode == "dec":
    h = sorted((rng.randint(0, 9) for _ in range(n)), reverse=True)
elif mode == "mountain":
    m = n // 2
    top = rng.randint(10, 9999)
    h = [max(0, top * min(i + 1, n - i) // (m + 1)) for i in range(n)]
elif mode == "valley":
    h = [B] + [rng.randint(0, 9) for _ in range(max(0, n - 2))] + ([B - rng.randint(0, 9)] if n > 1 else [])
elif mode == "zigzag":
    h = [9 if i % 2 == 0 else 0 for i in range(n)]
elif mode == "spikes":
    h = [rng.randint(0, 9) for _ in range(n)]
    for _ in range(max(2, min(20, n // 10))):
        h[rng.randint(0, n - 1)] = rng.randint(B // 2, B)
elif mode == "peakleft":
    h = [rng.randint(0, 9) for _ in range(n)]
    h[min(n - 1, 1)] = B
    h[max(0, n - 3)] = B // 2
elif mode == "zeros":
    h = [0] * n
elif mode == "equal":
    v = rng.randint(1, B)
    h = [v] * n
elif mode == "endsbig":
    h = [B] + [rng.randint(0, 9) for _ in range(max(0, n - 2))] + ([B] if n > 1 else [])
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, h)) + "\n")
