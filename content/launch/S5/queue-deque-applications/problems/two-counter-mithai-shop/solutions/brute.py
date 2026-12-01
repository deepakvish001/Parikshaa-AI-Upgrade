# The simplest idea: for every customer, look at every earlier customer at each counter.
# People at a counter at time a = earlier customers there who finish after a. O(n^2).
import sys

data = sys.stdin.read().split()
n = int(data[0])
done = []  # (counter, finish) of every earlier customer
out = []
for i in range(n):
    a, s = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    people = [0, 0]
    last = [0, 0]
    for c, f in done:
        if f > a:
            people[c] += 1
        last[c] = max(last[c], f)
    c = 0 if people[0] <= people[1] else 1
    finish = max(a, last[c]) + s
    done.append((c, finish))
    out.append("AB"[c] + " " + str(finish))
print("\n".join(out))
