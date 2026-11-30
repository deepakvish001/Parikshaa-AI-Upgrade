import sys

# Brute force: walk the line one character at a time, cut a word at every space, and for a
# word made only of digits build its value with value * 10 + digit.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for k in range(t):
    line = lines[1 + k] + " "
    total = 0
    word = ""
    for ch in line:
        if ch == " ":
            if word != "" and all("0" <= c <= "9" for c in word):
                value = 0
                for c in word:
                    value = value * 10 + (ord(c) - ord("0"))
                total += value
            word = ""
        else:
            word += ch
    out.append(str(total))
print("\n".join(out))
