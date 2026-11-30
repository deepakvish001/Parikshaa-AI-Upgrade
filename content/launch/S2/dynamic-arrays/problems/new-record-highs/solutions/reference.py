import sys


def record_days(s):
    # A NEW list of the days (counted from 1) whose points beat every earlier day.
    # Day 1 has no earlier day, so it always counts, and best starts at a real score: s[0].
    best = s[0]
    days = [1]  # viz: first
    for i in range(1, len(s)):
        if s[i] <= best:
            continue  # viz: same
        best = s[i]
        days.append(i + 1)  # viz: record
    return days


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = [int(t) for t in data[1:1 + n]]
    days = record_days(s)
    sys.stdout.write(str(len(days)) + "\n" + " ".join(map(str, days)) + "\n")


main()
