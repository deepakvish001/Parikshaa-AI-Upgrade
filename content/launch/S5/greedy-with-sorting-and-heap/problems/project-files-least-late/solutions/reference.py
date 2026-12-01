import sys


def least_lateness(hours, due):
    # One file at a time, from hour 0, no breaks. A file that ends at hour T is late by max(0, T - due).
    # Exchange argument: the file with the earlier due hour should go first, so sort by due hour.
    order = sorted(range(len(hours)), key=lambda i: due[i])
    clock = 0
    worst = 0
    for i in order:
        p, d = hours[i], due[i]
        clock += p  # viz: work
        late = clock - d
        worst = max(worst, late)  # viz: late
    return worst


def main():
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


main()
