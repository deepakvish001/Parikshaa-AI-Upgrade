import sys


# Wrong: copies the "second largest distinct value" walk from the lesson. A score equal to the
# top score is skipped, so when two players share the top score the second one is never used,
# and when every score is equal, second is never set at all.
def top_two_sum(a):
    first = a[0]
    second = -10**18
    for i in range(1, len(a)):
        if a[i] > first:
            second = first
            first = a[i]
        elif a[i] < first and a[i] > second:
            second = a[i]
    return first + second


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(top_two_sum(a))
