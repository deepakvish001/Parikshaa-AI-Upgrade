import sys
from bisect import bisect_left, bisect_right


def fix_leaks(events):
    # events is a list of ("leak", x, 0) or ("clamp", x, w). Return (p, sealed) per clamp.
    leaks = []
    answers = []
    for kind, x, w in events:
        i = bisect_left(leaks, x)  # viz: find
        if kind == "leak":
            if i == len(leaks) or leaks[i] != x:
                leaks.insert(i, x)
        elif i == len(leaks):
            answers.append((-1, 0))
        else:
            p = leaks[i]
            j = bisect_right(leaks, x + w)
            j = max(i, j)
            answers.append((p, j - i))
            del leaks[i:j]
    return answers


def main():
    data = sys.stdin.read().split()
    events = []
    i = 1
    while i < len(data):
        width = 2 if data[i] == "leak" else 3
        events.append((data[i], int(data[i + 1]), int(data[i + 2]) if width == 3 else 0))
        i += width
    for p, sealed in fix_leaks(events):
        print(p, sealed)


main()
