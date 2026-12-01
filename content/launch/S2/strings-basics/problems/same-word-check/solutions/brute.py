import sys


# Brute force: compare the lengths, then every pair of letters at the same index.
def same_word(a, b):
    if len(a) != len(b):
        return False
    for i in range(len(a)):
        if a[i] != b[i]:
            return False
    return True


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append("SAME" if same_word(data[1 + 2 * k], data[2 + 2 * k]) else "DIFFERENT")
print("\n".join(out))
