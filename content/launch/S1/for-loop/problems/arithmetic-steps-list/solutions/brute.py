# Builds every term again from the first stone: term number k starts at a and takes k steps of d.
# Nothing is carried from one term to the next, so it is slow (about c * c / 2 additions) but very literal.
import sys

data = sys.stdin.read().split()
a, d, c = int(data[0]), int(data[1]), int(data[2])
terms = []
for k in range(c):
    t = a
    for _ in range(k):
        t = t + d
    terms.append(str(t))
print(" ".join(terms))
