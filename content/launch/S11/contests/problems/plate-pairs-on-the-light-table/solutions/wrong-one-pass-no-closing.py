import sys

s = sys.stdin.readline().strip()
i = moves = 0
while i + 1 < len(s):
    if s[i] == s[i + 1]:
        moves += 1
        i += 2
    else:
        i += 1
print("Tara" if moves % 2 else "Kabir", len(s) - 2 * moves)
