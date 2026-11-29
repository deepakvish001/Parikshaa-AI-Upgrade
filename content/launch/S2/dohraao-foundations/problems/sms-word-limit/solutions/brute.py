import sys

# Brute force: really build each SMS part as a string, and start a new one when the joined text would pass 160 characters.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
for k in range(1, t + 1):
    parts = []
    current = ""
    for w in lines[k].split():
        candidate = w if current == "" else current + " " + w
        if len(candidate) <= 160:
            current = candidate
        else:
            parts.append(current)
            current = w
    parts.append(current)
    print(len(parts))
