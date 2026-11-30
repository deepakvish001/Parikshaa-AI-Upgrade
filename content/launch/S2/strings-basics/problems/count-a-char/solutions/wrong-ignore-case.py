import sys

# Wrong: lowercases the text and the character first, so a capital A is counted as an a,
# but the count must be case-sensitive.
lines = sys.stdin.read().split("\n")
text = lines[0]
c = lines[1].strip()
print(text.lower().count(c.lower()))
