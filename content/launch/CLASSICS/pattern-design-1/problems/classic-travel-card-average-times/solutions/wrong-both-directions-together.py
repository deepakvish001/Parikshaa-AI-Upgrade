import sys


inside = {}
totals = {}


def check_in(card, station, t):
    # The card enters this station at time t.
    inside[card] = (station, t)  # viz: enter


def check_out(card, station, t):
    # The card leaves at this station at time t.
    start, began = inside.pop(card)
    total = totals.setdefault("-".join(sorted([start, station])), [0, 0])
    total[0] += t - began
    total[1] += 1  # viz: leave


def average(start, end):
    # Return the average ride time from start to end.
    total = totals["-".join(sorted([start, end]))]
    return total[0] / total[1]  # viz: ask


def main():
    data = sys.stdin.read().split()
    i = 1
    out = []
    for _ in range(int(data[0])):
        op = data[i]
        if op == "avg":
            out.append("%.6f" % average(data[i + 1], data[i + 2]))
            i += 3
        else:
            tap = check_in if op == "in" else check_out
            tap(int(data[i + 1]), data[i + 2], int(data[i + 3]))
            i += 4
    print("\n".join(out))


main()
