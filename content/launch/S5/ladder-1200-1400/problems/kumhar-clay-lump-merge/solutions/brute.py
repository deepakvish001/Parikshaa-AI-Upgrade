import sys

# The statement, word for word: find the leftmost equal pair, knead it, start again.
data = sys.stdin.read().split()
n = int(data[0])
row = [int(v) for v in data[1:1 + n]]
while True:
    for i in range(len(row) - 1):
        if row[i] == row[i + 1]:
            row[i:i + 2] = [row[i] * 2]
            break
    else:
        break
print(len(row))
print(" ".join(map(str, row)))
