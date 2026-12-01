import sys

# Another correct method: sort a copy of all marks from high to low. The rank of a mark is
# 1 + its first position in that sorted list (everyone before it has strictly more).
# A dict from roll number to index finds the student.
data = sys.stdin.read().split()
n = int(data[0])
rows = [(int(data[1 + 3 * k]), data[2 + 3 * k], int(data[3 + 3 * k])) for k in range(n)]
where = {r[0]: k for k, r in enumerate(rows)}
desc = sorted((r[2] for r in rows), reverse=True)
pos = 1 + 3 * n
q = int(data[pos])
for k in range(q):
    roll = int(data[pos + 1 + k])
    if roll not in where:
        print("NOT FOUND")
    else:
        r = rows[where[roll]]
        print(r[1], desc.index(r[2]) + 1)
