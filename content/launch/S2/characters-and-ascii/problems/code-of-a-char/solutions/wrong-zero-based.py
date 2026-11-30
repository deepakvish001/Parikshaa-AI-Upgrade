import sys


# Wrong: gives the position counted from 0, so 'a' is 0 and 'z' is 25.
def alphabet_position(c):
    if "a" <= c <= "z":
        return ord(c) - ord("a")
    if "A" <= c <= "Z":
        return ord(c) - ord("A")
    return -1


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    c = data[1 + k]
    pos = alphabet_position(c)
    out.append(str(ord(c)) + " " + (str(pos) if pos >= 0 else "-"))
print("\n".join(out))
