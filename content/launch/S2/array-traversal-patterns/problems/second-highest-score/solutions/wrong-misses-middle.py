import sys

LOW = -(10**18)


# Wrong: second changes only when a new largest arrives. A score that is below
# first but above second (it comes after the top score) is never stored, so
# 90 50 80 prints NONE instead of 80.
def second_highest(a):
    first = LOW
    second = LOW
    for i in range(len(a)):
        x = a[i]
        if x > first:
            second = first
            first = x
    if second == LOW:
        return None
    return second


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    answer = second_highest(a)
    out.append("NONE" if answer is None else str(answer))
print("\n".join(out))
