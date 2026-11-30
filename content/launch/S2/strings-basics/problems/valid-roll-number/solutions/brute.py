import sys

# Brute force: build the "shape" of the string, D for a digit, U for a capital letter,
# x for anything else, and compare it with the shape of a roll number.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    shape = ""
    for c in data[1 + k]:
        if "0" <= c <= "9":
            shape += "D"
        elif "A" <= c <= "Z":
            shape += "U"
        else:
            shape += "x"
    out.append("VALID" if shape == "DDUUDDD" else "INVALID")
print("\n".join(out))
