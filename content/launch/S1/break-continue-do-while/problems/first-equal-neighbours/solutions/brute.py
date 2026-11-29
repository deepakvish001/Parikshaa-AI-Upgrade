# Keeps every value in a list, then checks every day from 2 to n against the day before it.
# It writes down every day that matches and prints the smallest one. No break, no "prev" box.
import sys

data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
matches = []
for day in range(2, n + 1):
    if a[day - 1] == a[day - 2]:
        matches.append(day)
print(min(matches) if matches else "NONE")
