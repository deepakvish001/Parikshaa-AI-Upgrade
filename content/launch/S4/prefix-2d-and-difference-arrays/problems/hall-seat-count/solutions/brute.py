import sys

# Plainly correct: for every block, look at each row of it and count the '.' characters
# between columns c1 and c2.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
hall = data[3:3 + n]
pos = 3 + n
out = []
for _ in range(q):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    free = 0
    for i in range(r1 - 1, r2):
        for j in range(c1 - 1, c2):
            if hall[i][j] == ".":
                free += 1
    out.append(free)
print("\n".join(map(str, out)))
