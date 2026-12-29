q = int(input())
slow, bad_for, good_for, hold = [int(x) for x in input().split()]
rounds, served = [], []


def is_bad(word):
    return word == "x" or int(word) > slow


def lasted(place, bad):
    """Seconds for which the region at `place` has been of this kind, or -1 if it is not so now."""
    start = None
    for r in reversed(rounds):
        if is_bad(r[place]) != bad:
            break
        start = r[0]
    return -1 if start is None else rounds[-1][0] - start


for _ in range(q - 1):
    now, home, second = input().split()
    rounds.append((int(now), home, second))
    before = served[-1] if served else 1
    other = 3 - before
    choice = before
    if lasted(before, True) >= bad_for and lasted(other, False) >= 0:
        choice = other
    elif before == 2 and lasted(1, False) >= good_for:
        k = len(served) - 1
        while served[k - 1] == 2:
            k -= 1
        if int(now) - rounds[k][0] >= hold:
            choice = 1
    served.append(choice)
    print(now, ["home", "second"][choice - 1] + (" moved" if choice != before else ""))
