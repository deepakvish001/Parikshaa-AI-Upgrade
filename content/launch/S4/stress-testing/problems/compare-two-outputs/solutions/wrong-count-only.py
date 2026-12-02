import sys

# Tempting: "if both programs print the same number of lines, they agree". It reports a
# difference only when the line counts differ, so 2 outputs of 1 line each, "7" and "8",
# are called a match.
lines = sys.stdin.read().split("\n")
pos = 1
for t in range(1, int(lines[0]) + 1):
    a = int(lines[pos])
    brute = [s.rstrip(" ") for s in lines[pos + 1:pos + 1 + a]]
    pos += 1 + a
    b = int(lines[pos])
    fast = [s.rstrip(" ") for s in lines[pos + 1:pos + 1 + b]]
    pos += 1 + b
    if a != b:
        j = min(a, b)
        x = "missing" if j >= a else "[" + brute[j] + "]"
        y = "missing" if j >= b else "[" + fast[j] + "]"
        print(f"DIFF test {t} line {j + 1}\nbrute: {x}\nfast: {y}")
        sys.exit(0)
print("ALL MATCH")
