import sys


# Wrong: the test is the wrong way round. It keeps a value when x % 2 == 1,
# so the returned list holds the odd values instead of the even ones.
def collect_evens(v):
    evens = []
    for x in v:
        if x % 2 == 1:
            evens.append(x)
    return evens


data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(t) for t in data[1:1 + n]]
evens = collect_evens(v)
print(len(evens))
print(" ".join(map(str, evens)))
