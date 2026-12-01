import re
import sys

# Plainly correct: a token is an integer exactly when the whole of it matches "optional sign, then digits".
tokens = sys.stdin.read().split()
nums = [int(t) for t in tokens if re.fullmatch(r"[+-]?[0-9]+", t)]
print(len(nums), sum(nums))
