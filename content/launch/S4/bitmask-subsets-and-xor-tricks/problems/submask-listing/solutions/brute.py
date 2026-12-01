import sys

# The simplest idea: try every number s from m down to 0 and keep it when it has no bit outside m.
data = sys.stdin.read().split()
q = int(data[0])
for k in range(q):
    m = int(data[1 + k])
    subs = [s for s in range(m, -1, -1) if s & m == s]
    print(len(subs))
    print(" ".join(map(str, subs)))
