import sys

# Wrong: replaces the shortcut text wherever it appears, also inside longer words,
# so "gmail" becomes "good-morningail" and "update" becomes "youpdate".
lines = sys.stdin.read().split("\n")
k = int(lines[0])
message = lines[k + 1]
for i in range(1, k + 1):
    short, full = lines[i].split()
    message = message.replace(short, full)
print(message)
