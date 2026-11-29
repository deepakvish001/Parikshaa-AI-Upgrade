import sys

# Wrong: prints the first list, then the roll numbers of the second list that are not in the first one.
# Every roll number appears once, but the order is not increasing when the second list has smaller ones.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
in_a = set(a)
result = a + [x for x in b if x not in in_a]
print(" ".join(map(str, result)))
