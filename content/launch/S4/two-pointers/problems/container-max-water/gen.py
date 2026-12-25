# Args: seed n mode. Prints one test: "n", then the n pole heights h[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and h[i] <= 10^9, but 2 * 10^5 heights of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit
# heights (or only a few tall poles among 1-digit ones, modes spikes/endsbig), and the tests where
# every height is large ("big") stop at 7.5 * 10^4 poles.
# mode (the heights):
#   digit    - random in 1..9
#   small    - random in 0..20 (zeros allowed)
#   big      - random in 1..10^9
#   inc      - non-decreasing 1-digit heights (the best pair often uses the last pole)
#   dec      - non-increasing 1-digit heights
#   mountain - heights rise to a peak (at most 9999) in the middle, then fall
#   valley   - tall ends, low middle: the first and last poles are the best pair
#   spikes   - 1-digit heights with a few tall poles (up to 10^9) at random places inside;
#              the best pair is 2 spikes far apart, not the first and last pole
#   zeros    - every height is 0 (the answer is 0)
#   equal    - every height is the same random value
#   endsbig  - h[1] = h[n] = 10^9, 1-digit heights between: the largest areas (about 2 * 10^14)
#   tallest  - 1 pole of 10^9 in the middle and no other near it: 2 poles of 10^6 near the two ends
#              give the best area, so fixing the tallest pole as one side fails
#   trap     - built against "move the taller pole": a short pole at each end, 2 tall poles
#              near the ends; moving the taller pole walks away from both of them
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "digit"
rng = random.Random(seed)
B = 10**9

if mode == "digit":
    h = [rng.randint(1, 9) for _ in range(n)]
elif mode == "small":
    h = [rng.randint(0, 20) for _ in range(n)]
elif mode == "big":
    h = [rng.randint(1, B) for _ in range(n)]
elif mode == "inc":
    h = sorted(rng.randint(1, 9) for _ in range(n))
elif mode == "dec":
    h = sorted((rng.randint(1, 9) for _ in range(n)), reverse=True)
elif mode == "mountain":
    m = n // 2
    top = rng.randint(10, 9999)
    h = [max(1, top * min(i + 1, n - i) // (m + 1)) for i in range(n)]
elif mode == "valley":
    h = [B] + [rng.randint(0, 9) for _ in range(n - 2)] + [B - rng.randint(0, 9)]
elif mode == "spikes":
    h = [rng.randint(1, 9) for _ in range(n)]
    for _ in range(max(2, min(20, n // 10))):
        h[rng.randint(1, n - 2)] = rng.randint(B // 2, B)
elif mode == "zeros":
    h = [0] * n
elif mode == "equal":
    v = rng.randint(1, B)
    h = [v] * n
elif mode == "endsbig":
    h = [B] + [rng.randint(1, 9) for _ in range(n - 2)] + [B]
elif mode == "trap":
    h = [rng.randint(1, 9) for _ in range(n)]
    h[0], h[n - 1] = 1, 2
    h[1] = rng.randint(B // 2, B)
    h[n - 2] = rng.randint(B // 2, B)
elif mode == "tallest":
    h = [rng.randint(1, 9) for _ in range(n)]
    h[n // 2] = B
    h[min(n - 1, 1)] = 10**6
    h[max(0, n - 2)] = 10**6
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, h)) + "\n")
