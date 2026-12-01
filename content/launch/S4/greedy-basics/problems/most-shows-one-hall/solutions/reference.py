import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    shows = []
    for i in range(n):
        s, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        shows.append((e, i + 1, s))
    # Earliest end first; on the same end time, the smaller id first.
    shows.sort()
    last_end = -1  # nothing chosen yet; every start time is >= 0
    chosen = []
    for e, sid, s in shows:
        if s < last_end:
            continue  # viz: clash
        # s >= last_end: a show may start exactly when the previous one ends.
        chosen.append(sid)
        last_end = e  # viz: take
    sys.stdout.write(str(len(chosen)) + "\n" + " ".join(map(str, chosen)) + "\n")


main()
