import sys


def least_lateness(hours, due):
    # Wrong: starts with the file that has the least spare time, due - hours ("the most urgent").
    # It sounds clever, but a long file with little slack can push a short file with an early due hour too late.
    order = sorted(range(len(hours)), key=lambda i: (due[i] - hours[i], due[i]))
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
