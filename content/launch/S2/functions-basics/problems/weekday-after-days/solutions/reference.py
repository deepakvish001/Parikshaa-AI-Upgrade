import sys


def day_name(d):
    # Turn a day number into its name: 0 is Monday, 6 is Sunday.
    if d == 0:
        return "Monday"
    if d == 1:
        return "Tuesday"
    if d == 2:
        return "Wednesday"
    if d == 3:
        return "Thursday"
    if d == 4:
        return "Friday"
    if d == 5:
        return "Saturday"
    return "Sunday"


def day_after(d, k):
    # Every 7 days the week comes back to the same day, so only k % 7 matters.
    step = k % 7  # viz: shrink
    target = (d + step) % 7  # viz: wrap
    return target


def solve(tokens, out):
    # One test case: read today's day number and k, print the name of the day after k days.
    d = int(next(tokens))
    k = int(next(tokens))
    target = day_after(d, k)
    name = day_name(target)
    out.append(name)  # viz: print


def main():
    tokens = iter(sys.stdin.buffer.read().split())
    t = int(next(tokens))
    out = []
    for _ in range(t):
        solve(tokens, out)
    sys.stdout.write("\n".join(out) + "\n")


main()
