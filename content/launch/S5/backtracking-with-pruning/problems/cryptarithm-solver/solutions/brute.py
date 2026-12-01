import sys
from itertools import permutations

# Brute force: try every way to give the letters different digits (up to 10! ways), keep the ones with
# no leading zero where the sum is right, and remember the smallest digit string in letter order.
data = sys.stdin.read().split()
t = int(data[0])
for puzzle in data[1:1 + t]:
    left, result = puzzle.split("=")
    words = left.split("+")
    letters = sorted(set(puzzle) - set("+="))
    lead = set(w[0] for w in words + [result] if len(w) > 1)
    count = 0
    best = None
    for digits in permutations(range(10), len(letters)):
        val = dict(zip(letters, digits))
        if any(val[ch] == 0 for ch in lead):
            continue

        def number(w):
            x = 0
            for ch in w:
                x = x * 10 + val[ch]
            return x

        if sum(number(w) for w in words) == number(result):
            count += 1
            key = "".join(map(str, digits))
            if best is None or key < best:
                best = key
    print(count)
    if count > 0:
        digit = dict(zip(letters, best))
        print("".join(digit.get(ch, ch) for ch in puzzle))
