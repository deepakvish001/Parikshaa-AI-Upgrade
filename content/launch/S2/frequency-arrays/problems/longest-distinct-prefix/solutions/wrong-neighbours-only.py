import sys


# Wrong: only compares each song with the one just before it (a[i] == a[i - 1]).
# A song that comes back after other songs, like 1 2 1, is never noticed.
def longest_distinct_prefix(a):
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            return i
    return len(a)


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(longest_distinct_prefix(a))
