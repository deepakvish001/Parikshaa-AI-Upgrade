import sys

data = iter(map(int, sys.stdin.read().split()))
row = []
marks = [0]
for _ in range(next(data)):
    t = next(data)
    if t <= 2:
        marks.append(next(data))
        k = len(marks) - 1
        row = [k] + row if t == 1 else row + [k]
    elif t <= 4:
        if not row:
            print("empty")
        else:
            row = row[1:] if t == 3 else row[:-1]
    elif t == 5 or t == 8:
        k = next(data)
        d = next(data) if t == 5 else 0
        if k not in row:
            print("gone")
        elif t == 5:
            marks[k] += d
        else:
            print(marks[k])
    else:
        p = next(data)
        d = next(data) if t == 6 else 0
        if p > len(row):
            print("none")
        elif t == 6:
            marks[row[p - 1]] += d
        else:
            print(marks[row[p - 1]])
print(len(row))
print(*[marks[k] for k in row])
