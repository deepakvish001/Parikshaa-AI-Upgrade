import sys


# Wrong: uses >= instead of >, so a value exactly equal to the average is kept too.
def above_average(v):
    n = len(v)
    total = sum(v)
    return [x for x in v if x * n >= total]


data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(t) for t in data[1:1 + n]]
above = above_average(v)
print(len(above))
print(" ".join(map(str, above)))
