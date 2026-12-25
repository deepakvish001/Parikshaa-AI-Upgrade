import sys


lines = sys.stdin.read().split("\n")
titles = lines[1].split()
back = [int(x) for x in lines[2].split()]
due = [int(x) for x in lines[3].split()]
found = []
j = 0
while j < len(back):
    if back[j] - due[j] > 0:
        found.append("%d %s %d" % (j + 1, titles[j], back[j] - due[j]))
    j += 1
print(len(found))
for row in found:
    print(row)
