import sys


# Wrong: after the pairs it always adds the rest of a. When b is the longer word,
# the rest of a is empty and the last letters of b are lost.
def zigzag_merge(a, b):
    m = min(len(a), len(b))
    r = ""
    for i in range(m):
        r += a[i]
        r += b[i]
    r += a[m:]
    return r


data = sys.stdin.read().split()
t = int(data[0])
out = [zigzag_merge(data[1 + 2 * k], data[2 + 2 * k]) for k in range(t)]
sys.stdout.write("\n".join(out) + "\n")
