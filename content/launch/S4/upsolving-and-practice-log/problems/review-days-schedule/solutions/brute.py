import sys

# Plainly correct: list all 4m review days, then for every different day, in increasing order,
# count how many times it appears in the list (a full scan per day).
data = sys.stdin.read().split()
m = int(data[0])
d = [int(x) for x in data[1:1 + m]]
reviews = []
for x in d:
    for off in (1, 3, 7, 21):
        reviews.append(x + off)
lines = []
for day in sorted(set(reviews)):
    lines.append(f"{day} {reviews.count(day)}")
print(len(lines))
print("\n".join(lines))
