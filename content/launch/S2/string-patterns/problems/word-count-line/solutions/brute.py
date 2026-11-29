import sys

# Brute force: walk the line and count the places where a letter comes right after a space
# (or at the very start).
line = sys.stdin.readline().rstrip("\n")
count = 0
for i in range(len(line)):
    if line[i] != " " and (i == 0 or line[i - 1] == " "):
        count += 1
print(count)
