import sys

# Brute force: for each letter a to z, count it (both cases) by walking the whole line; keep the first best.
s = sys.stdin.readline().rstrip("\r\n")
best_letter = None
best_count = 0
for letter in "abcdefghijklmnopqrstuvwxyz":
    count = 0
    for c in s:
        if c == letter or c == letter.upper():
            count += 1
    if count > best_count:
        best_letter = letter
        best_count = count
print("NONE" if best_letter is None else f"{best_letter} {best_count}")
