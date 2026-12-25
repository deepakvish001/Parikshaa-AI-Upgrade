import sys

rows = sys.stdin.read().split("\n")
w = int(rows[0].split()[0])
made = []
failed = 0
for i in range(1, w + 1):
    for word in rows[i].split()[1:]:
        value = int(word)
        if value < 0:
            failed += 1
        else:
            made.append(value)
made.sort()
print(" ".join(map(str, made)) if made else "-")
print(failed)
print(0)
print(0)
