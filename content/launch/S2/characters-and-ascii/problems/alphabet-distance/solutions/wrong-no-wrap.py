import sys


# Wrong: b - a with no wrap, so when b comes before a in the alphabet the answer is negative.
def forward_distance(a, b):
    return (ord(b) - ord("a")) - (ord(a) - ord("a"))


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(forward_distance(data[1 + 2 * k], data[2 + 2 * k])) for k in range(t)))
