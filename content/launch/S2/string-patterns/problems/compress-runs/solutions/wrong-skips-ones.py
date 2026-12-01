import sys


# Wrong: leaves out the count when a run has length 1, so abc prints abc instead of a1b1c1.
def compress(s):
    n = len(s)
    r = ""
    i = 0
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        r += s[i] + (str(j - i) if j - i > 1 else "")
        i = j
    return r


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(compress(s) for s in data[1:1 + t]))
