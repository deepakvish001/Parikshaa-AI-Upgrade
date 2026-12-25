import sys

row = list(sys.stdin.readline().strip())
moves = 0
found = True
while found:
    found = False
    for i in range(len(row) - 1):
        if row[i] == row[i + 1]:
            del row[i:i + 2]
            moves += 1
            found = True
            break
print("Tara" if moves % 2 else "Kabir", len(row))
