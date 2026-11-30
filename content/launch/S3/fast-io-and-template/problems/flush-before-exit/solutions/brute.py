import sys

# Plainly correct: keep every day's earnings in a list. For "1 x" add up the whole list again;
# for "2" walk the list from day 1 and keep the first day with the largest earnings.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
days = []
lines = []
for _ in range(q):
    if data[pos] == "1":
        days.append(int(data[pos + 1]))
        pos += 2
        lines.append(str(sum(days)))
    else:
        pos += 1
        best_day = 1
        for d in range(1, len(days) + 1):
            if days[d - 1] > days[best_day - 1]:
                best_day = d
        lines.append(f"{days[best_day - 1]} {best_day}")
print("\n".join(lines))
