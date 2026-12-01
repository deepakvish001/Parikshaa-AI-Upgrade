import re
import sys

# Plainly correct, a different way: repeatedly match "digits, then #" at the front of what is
# left, cut off that many characters as the word, and go on with the rest.
rest = sys.stdin.readline().rstrip("\n")
words = []
while rest:
    m = re.match(r"([0-9]+)#", rest)
    length = int(m.group(1))
    start = m.end()
    words.append(rest[start:start + length])
    rest = rest[start + length:]
print(len(words))
for w in words:
    print(w)
