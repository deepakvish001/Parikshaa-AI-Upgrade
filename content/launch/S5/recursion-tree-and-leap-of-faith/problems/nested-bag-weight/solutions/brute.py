import sys

# Brute force: no recursion. Walk the string once and keep the current depth in a counter:
# "(" goes one level deeper, ")" comes back up, and a number is the weight of the bag just opened.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + q]
    depth = 0
    total = 0
    i = 0
    while i < len(s):
        if s[i] == "(":
            depth += 1
            i += 1
            j = i
            while s[j].isdigit():
                j += 1
            total += int(s[i:j]) * depth
            i = j
        else:
            depth -= 1
            i += 1
    out.append(str(total))
print("\n".join(out))
