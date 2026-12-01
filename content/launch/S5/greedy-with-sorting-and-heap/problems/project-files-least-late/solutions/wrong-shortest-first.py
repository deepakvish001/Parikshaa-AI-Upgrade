import sys


def least_lateness(hours, due):
    # Wrong: finishes the shortest files first, to "clear the list quickly".
    # It ignores the due hours, so a long file that is due soon is done last and is very late.
    order = sorted(range(len(hours)), key=lambda i: hours[i])
    clock = 0
    worst = 0
    for i in order:
        clock += hours[i]
        worst = max(worst, clock - due[i])
    return worst


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    hours = [0] * n
    due = [0] * n
    for i in range(n):
        hours[i] = int(data[pos])
        due[i] = int(data[pos + 1])
        pos += 2
    out.append(str(least_lateness(hours, due)))
sys.stdout.write("\n".join(out) + "\n")
