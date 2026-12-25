import sys

data = sys.stdin.read().split("\n")
for i in range(1, int(data[0]) + 1):
    note = data[i] if i < len(data) else ""
    names = []
    for piece in note.split(","):
        words = piece.split()
        if words:
            names.append(" ".join(words))
    if names:
        print(" > ".join(names) + " | last: " + names[len(names) - 1])
    else:
        print("NONE")
