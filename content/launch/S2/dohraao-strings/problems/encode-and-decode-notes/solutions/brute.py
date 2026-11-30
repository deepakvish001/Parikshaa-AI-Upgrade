import sys

# Brute force: go through a list of (letter, count) pairs. To encode, add each letter to the last pair
# or start a new pair, then write the pairs. To decode, read the pairs and grow the word one letter at a
# time with word = word + letter.
data = sys.stdin.read().split()
t = int(data[0])
for k in range(t):
    op, text = data[1 + 2 * k], data[2 + 2 * k]
    if op == "E":
        pairs = []
        for c in text:
            if pairs and pairs[-1][0] == c:
                pairs[-1][1] += 1
            else:
                pairs.append([c, 1])
        code = ""
        for c, n in pairs:
            code = code + c + (str(n) if n > 1 else "")
        print(code)
    else:
        pairs = []
        for c in text:
            if c.isdigit():
                pairs[-1][1] = pairs[-1][1] + c
            else:
                pairs.append([c, ""])
        word = ""
        for c, digits in pairs:
            for _ in range(int(digits) if digits else 1):
                word = word + c
        print(word)
