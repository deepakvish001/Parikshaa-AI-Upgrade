import sys

# Wrong: when encoding, writes the count even for a run of 1, so "aaabcc" becomes "a3b1c2"
# instead of "a3bc2". Decoding is correct.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    op, text = data[1 + 2 * k], data[2 + 2 * k]
    if op == "E":
        parts = []
        i = 0
        while i < len(text):
            j = i
            while j < len(text) and text[j] == text[i]:
                j += 1
            parts.append(text[i] + str(j - i))
            i = j
        out.append("".join(parts))
    else:
        parts = []
        i = 0
        while i < len(text):
            letter = text[i]
            i += 1
            num = 0
            while i < len(text) and text[i].isdigit():
                num = num * 10 + int(text[i])
                i += 1
            parts.append(letter * max(num, 1))
        out.append("".join(parts))
sys.stdout.write("\n".join(out) + "\n")
