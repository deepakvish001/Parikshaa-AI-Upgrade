import sys

# Plainly correct: take the students in input order; each one walks up 1 room at a time from the
# room they asked for until they find a free room. (The set of rooms taken at the end is the same
# for every order, so the total number of pushes is the same too.)
data = sys.stdin.read().split()
n = int(data[0])
taken = set()
moves = 0
for i in range(n):
    room = int(data[1 + i])
    while room in taken:
        room += 1
        moves += 1
    taken.add(room)
print(moves)
