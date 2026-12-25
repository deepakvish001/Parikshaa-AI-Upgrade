import sys
d = sys.stdin.read().split()
n = int(d[0])
start = int(d[1])
people = 0
for i in range(n):
    people = people + int(d[2 + i])
end = start + people
print(end % 4294967296, end // 4294967296, people)
