import sys

# Bug (speed): for each meeting, walks the rooms 1, 2, 3, ... to find the lowest one whose
# last meeting has ended. That is right, but O(rooms) per meeting: when 5 * 10^4 meetings all
# overlap, it is about 1.25 * 10^9 room checks.
data = sys.stdin.buffer.read().split()
n = int(data[0])
S = [int(x) for x in data[1:2 * n + 1:2]]
E = [int(x) for x in data[2:2 * n + 2:2]]
ends = []
room = [0] * n
for i in sorted(range(n), key=lambda j: S[j]):
    s = S[i]
    r = 0
    while r < len(ends) and ends[r] > s:
        r += 1
    if r == len(ends):
        ends.append(0)
    ends[r] = E[i]
    room[i] = r + 1
sys.stdout.write(str(len(ends)) + "\n" + " ".join(map(str, room)) + "\n")
