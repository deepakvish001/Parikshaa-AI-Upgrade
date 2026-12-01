import sys

# Wrong: sorts and reads s[k], forgetting that k is 1-based. It prints the (k+1)-th smallest,
# and for k = n it reads past the end of the list.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
marks = [int(t) for t in data[2:2 + n]]
ks = [int(t) for t in data[2 + n:2 + n + q]]
s = sorted(marks)
print("\n".join(str(s[k]) for k in ks))
