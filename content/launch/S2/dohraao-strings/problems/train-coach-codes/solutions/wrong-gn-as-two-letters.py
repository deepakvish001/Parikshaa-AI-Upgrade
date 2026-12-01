import sys

# Wrong: treats every class as one letter. For GN4 it takes G as the class and "N4" as the
# number part, which is not all digits, so the coach number comes out as 0.
names = {"S": "SLEEPER", "B": "AC3", "A": "AC2", "H": "FIRST", "G": "GENERAL"}
data = sys.stdin.read().split()
t = int(data[0])
out = []
for code in data[1:t + 1]:
    rest = code[1:]
    num = int(rest) if rest.isdigit() else 0
    out.append(names[code[0]] + " " + str(num))
print("\n".join(out))
