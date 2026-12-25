import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, letters, longest = A[1], A[2], A[3]
text = []
size = 0
previous = ""
while size < n:
    choices = [c for c in "dhintkgrab"[:max(2, letters)] if c != previous]
    previous = rng.choice(choices) if letters > 1 else "a"
    length = min(n - size, rng.randint(1, longest))
    text.append(previous * length)
    size += length
print("".join(text))
