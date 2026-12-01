import sys


def fewest_rounds(students):
    # students: list of (l, r); the student is in the hall during [l, r], both minutes included.
    # Greedy by end: the student who leaves first decides when the next round must happen.
    students.sort(key=lambda s: s[1])
    last = 0  # minute of the latest round so far (0 means no round yet; every l is at least 1)
    rounds = 0
    for l, r in students:
        if l <= last:
            # This student was already in the hall at minute `last`, so the warden saw them.
            continue  # viz: seen
        # Not seen yet: the latest moment that still catches this student is r. Go then.
        last = r
        rounds += 1  # viz: round
    return rounds


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        students = []
        for _ in range(n):
            students.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
        out.append(str(fewest_rounds(students)))
    sys.stdout.write("\n".join(out) + "\n")


main()
