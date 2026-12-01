import sys


# Wrong: the loop starts at box 0 and uses >=. The first score is always ">=" itself, so it is
# counted, and every later score that only equals the first is counted too.
def count_beats_first(a):
    first = a[0]
    count = 0
    for i in range(0, len(a)):
        if a[i] >= first:
            count += 1
    return count


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(count_beats_first(a))
