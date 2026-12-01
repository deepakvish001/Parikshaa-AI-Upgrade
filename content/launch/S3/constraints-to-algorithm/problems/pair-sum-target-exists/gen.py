# Args: seed n mode. Prints one test.
# Modes:
#   small  - values in 0..20, T in 0..40 (the brute can check it)
#   tiny   - values in 0..9999, T in 0..19998 (short numbers, so n can be 2 * 10^5)
#   random - values in 0..10^6, T in 0..2 * 10^6
#   far    - values in 0..9999, T near 2 * 10^6: answer NO, and every T - a_i is above 10^6
#   parity - every value even, T odd: answer NO (breaks the double loop)
#   late   - values are multiples of 4 except the last two, which are 1 more than a multiple of 4
#            and add up to T: answer YES, found only at the very end
#   half   - values are multiples of 4 except one odd x, and T = 2 * x: answer NO,
#            but using x twice says YES
import random
import sys

MAX_V = 10 ** 6
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def mult4(count):
    return [4 * rng.randint(0, MAX_V // 4) for _ in range(count)]


if mode == "small":
    a = [rng.randint(0, 20) for _ in range(n)]
    target = rng.randint(0, 40)
elif mode == "tiny":
    a = [rng.randint(0, 9999) for _ in range(n)]
    target = rng.randint(0, 19998)
elif mode == "far":
    a = [rng.randint(0, 9999) for _ in range(n)]
    target = rng.randint(1990000, 2 * MAX_V)
elif mode == "parity":
    a = [2 * rng.randint(0, MAX_V // 2) for _ in range(n)]
    target = 2 * rng.randint(0, MAX_V - 1) + 1
elif mode == "late":
    x = 4 * rng.randint(0, (MAX_V - 1) // 4) + 1
    y = 4 * rng.randint(0, (MAX_V - 1) // 4) + 1
    a = mult4(n - 2) + [x, y]
    target = x + y
elif mode == "half":
    x = 2 * rng.randint(0, MAX_V // 2 - 1) + 1
    a = mult4(n - 1)
    a.insert(rng.randint(0, n - 1), x)
    target = 2 * x
else:
    a = [rng.randint(0, MAX_V) for _ in range(n)]
    target = rng.randint(0, 2 * MAX_V)
print(n, target)
print(" ".join(map(str, a)))
