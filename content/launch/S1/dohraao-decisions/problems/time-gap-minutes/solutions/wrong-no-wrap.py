import sys

data = sys.stdin.read().split()
h1, m1, h2, m2 = int(data[0]), int(data[1]), int(data[2]), int(data[3])
start = h1 * 60 + m1
end = h2 * 60 + m2
print(end - start)   # no next-day rule: an overnight shift gives a negative answer, equal times give 0
