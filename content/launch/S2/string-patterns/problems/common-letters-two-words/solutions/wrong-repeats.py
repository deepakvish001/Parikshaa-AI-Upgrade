import sys


# Wrong: counts each letter in both words and prints it min(count in a, count in b) times,
# so a letter that is twice in both words is printed twice: papaya apple gives aapp, not ap.
def common_letters(a, b):
    ca, cb = [0] * 26, [0] * 26
    for ch in a:
        ca[ord(ch) - 97] += 1
    for ch in b:
        cb[ord(ch) - 97] += 1
    r = ""
    for c in range(26):
        r += chr(97 + c) * min(ca[c], cb[c])
    return r if r else "NONE"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(common_letters(data[1 + 2 * k], data[2 + 2 * k]) for k in range(t)))
