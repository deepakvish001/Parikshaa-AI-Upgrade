import sys

# Brute force: build every possible code (5 classes, no number or 1..99) and compare.
names = [("S", "SLEEPER"), ("B", "AC3"), ("A", "AC2"), ("H", "FIRST"), ("GN", "GENERAL")]
data = sys.stdin.read().split()
t = int(data[0])
out = []
for code in data[1:t + 1]:
    for part, name in names:
        for num in range(0, 100):
            if code == part + (str(num) if num > 0 else ""):
                out.append(name + " " + str(num))
print("\n".join(out))
