# Keeps every change as text and sorts it by its look: a leading "-" means negative,
# the text "0" means zero, anything else is positive. Then it counts each list.
import sys

data = sys.stdin.read().split()
n = int(data[0])
changes = data[1:1 + n]
negative = [s for s in changes if s.startswith("-")]
zeros = [s for s in changes if s == "0"]
positive = [s for s in changes if s not in negative and s not in zeros]
print(len(positive), len(negative), len(zeros))
