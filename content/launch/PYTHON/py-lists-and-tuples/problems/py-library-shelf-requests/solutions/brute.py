import sys


def change(row, cmd):
    kind = cmd[0]
    if kind == "ADD":
        return row + [cmd[1]]
    if kind == "PUT":
        i = int(cmd[1])
        return row[:i] + [cmd[2]] + row[i:]
    if kind == "TAKE":
        return row[:-1]
    if kind == "DROP":
        for j in range(len(row)):
            if row[j] == cmd[1]:
                return row[:j] + row[j + 1:]
        return row
    return row + cmd[1:]


lines = sys.stdin.read().split("\n")
q = int(lines[0].split()[1])
row = lines[1].split()
for k in range(q):
    row = change(row, lines[2 + k].split())
    print(len(row))
print(" ".join(row) if row else "empty")
