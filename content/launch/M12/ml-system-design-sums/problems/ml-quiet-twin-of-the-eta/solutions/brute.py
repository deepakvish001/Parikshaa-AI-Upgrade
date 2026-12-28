import sys


def read_shadow(rides, deadline, lost_max, slow_max, gap_max, least):
    came = sorted(r[4] for r in rides if r[4] != -1)
    good = [r for r in rides if r[4] != -1 and r[4] <= deadline]
    lost = len(rides) - len(good)
    tail = 0
    for place, v in enumerate(came, 1):
        if place * 100 >= 95 * len(came):
            tail = v
            break
    old_err = new_err = 0.0
    if good:
        old_err = sum(abs(r[2] - r[1]) for r in good) / len(good)
        new_err = sum(abs(r[3] - r[1]) for r in good) / len(good)
    worst, gap = -1, 0.0
    for z in sorted(set(r[0] for r in good)):
        here = [r for r in good if r[0] == z]
        if len(here) < least:
            continue
        g = sum(abs(r[3] - r[1]) - abs(r[2] - r[1]) for r in here) / len(here)
        if worst == -1 or g > gap:
            worst, gap = z, g
    if lost * 100 > lost_max * len(rides):
        verdict = "LOST"
    elif tail > slow_max:
        verdict = "SLOW"
    elif new_err > old_err:
        verdict = "WORSE"
    elif worst != -1 and gap > gap_max:
        verdict = "ZONE"
    else:
        verdict = "READY"
    return verdict, lost / len(rides), tail, old_err, new_err, worst, gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, deadline, lost_max, slow_max, gap_max, least = map(int, data[at:at + 6])
        at += 6
        cols = []
        for _ in range(5):
            cols.append([int(x) for x in data[at:at + n]])
            at += n
        print("%s %.6f %d %.6f %.6f %d %.6f" % read_shadow(list(zip(*cols)), deadline, lost_max, slow_max, gap_max, least))


main()
