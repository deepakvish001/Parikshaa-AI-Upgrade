import sys


# Wrong: a = a + b builds a NEW list and points the local name a at it.
# The caller's list is never touched, so main prints the old a.
def append_all(a, b):
    a = a + b


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
m = int(data[1 + n])
b = [int(t) for t in data[2 + n:2 + n + m]]
append_all(a, b)
print(len(a))
print(" ".join(map(str, a)))
