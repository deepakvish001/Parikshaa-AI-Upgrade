# Args: seed t mode min_len max_len max_addends [max_letters]. Prints one test with t puzzles.
# max_letters (default 10) caps the number of different letters in plant, trunc and rand puzzles.
# Modes:
#   plant: pick a random digit for each letter (different letters, different digits), random numbers
#          with no leading zero, add them up, and write everything in letters: at least one solution.
#   full:  like plant, but every one of the 10 digits gets a letter, so the puzzle has 10 letters
#          (the slowest kind for a search over all 10! digit orders).
#   trunc: like plant, but the result loses its first digit, so the sum overflows the result
#          (catches a search that forgets the final carry).
#   rand:  random words over a few letters (often 0 solutions, sometimes many).
#   longres: like plant, but the result is longer than every addend, so its first letter comes
#          from the last carry.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2]
lo, hi, max_add = int(args[3]), int(args[4]), int(args[5])
max_letters = int(args[6]) if len(args) > 6 else 10
rng = random.Random(seed)
LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def planted(need_all):
    while True:
        k = rng.randint(2, max_add)
        nums = []
        for _ in range(k):
            length = rng.randint(lo, hi)
            first = rng.randint(1, 9) if length > 1 else rng.randint(0, 9)
            nums.append(str(first) + "".join(str(rng.randint(0, 9)) for _ in range(length - 1)))
        total = str(sum(int(x) for x in nums))
        if mode == "trunc":
            if len(total) <= max(len(x) for x in nums) or len(total) < 3 or total[1] == "0":
                continue
            total = total[1:]
        if mode == "longres" and len(total) <= max(len(x) for x in nums):
            continue
        if len(total) > 8:
            continue
        digits = set("".join(nums) + total)
        if need_all and len(digits) < 10:
            continue
        if len(digits) > max_letters:
            continue
        names = rng.sample(LETTERS, 10)
        word = {str(d): names[d] for d in range(10)}
        return "+".join("".join(word[ch] for ch in x) for x in nums) + "=" + "".join(word[ch] for ch in total)


def random_puzzle():
    while True:
        pool = rng.sample(LETTERS, rng.randint(3, max_letters))
        k = rng.randint(2, max_add)
        ws = ["".join(rng.choice(pool) for _ in range(rng.randint(lo, hi))) for _ in range(k)]
        longest = max(len(w) for w in ws)
        res = "".join(rng.choice(pool) for _ in range(rng.randint(longest, min(8, longest + 1))))
        p = "+".join(ws) + "=" + res
        if len(set(p) - set("+=")) <= 10:
            return p


print(t)
for _ in range(t):
    if mode == "rand":
        print(random_puzzle())
    else:
        print(planted(mode == "full"))
