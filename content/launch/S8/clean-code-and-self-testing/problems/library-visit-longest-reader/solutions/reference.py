import sys


def longest_reader(kinds, times, ids, close):
    # kinds[i] is "I" or "O". Return (id, total minutes), or (0, 0).
    inside = {}
    total = {}
    for kind, t, member in zip(kinds, times, ids):
        if kind == "I":
            if member not in inside:
                inside[member] = t  # viz: enter
            continue
        if member not in inside:
            continue
        start = inside.pop(member)
        total[member] = total.get(member, 0) + t - start  # viz: leave
    for member, start in inside.items():
        total[member] = total.get(member, 0) + close - start  # viz: shut
    best = (0, 0)
    for member, minutes in total.items():
        if minutes > best[1] or (minutes == best[1] and minutes > 0 and member < best[0]):
            best = (member, minutes)
    return best


def main():
    data = sys.stdin.read().split()
    close = int(data[1])
    kinds = data[2::3]
    times = [int(x) for x in data[3::3]]
    ids = [int(x) for x in data[4::3]]
    print(*longest_reader(kinds, times, ids, close))


main()
