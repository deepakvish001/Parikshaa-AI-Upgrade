import sys
from itertools import combinations

# Brute force: try every set of m good seats and keep the sets where no two students are side
# neighbours or diagonal neighbours in next rows. C(good seats, m) sets, so only for small tests.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    r, c, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    hall = data[pos + 3:pos + 3 + r]
    pos += 3 + r
    seats = [(i, j) for i in range(r) for j in range(c) if hall[i][j] == "."]
    count = 0
    for chosen in combinations(seats, m):
        taken = set(chosen)
        ok = True
        for (i, j) in chosen:
            if (i, j + 1) in taken or (i + 1, j - 1) in taken or (i + 1, j + 1) in taken:
                ok = False
                break
        if ok:
            count += 1
    print(count)
