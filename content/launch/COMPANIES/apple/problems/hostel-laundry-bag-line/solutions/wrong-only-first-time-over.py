import sys


def laundry_line(limit, events):
    # events is a list of (type, s, c). Return a list of (student, clothes), front to back.
    line = {}
    for kind, s, c in events:
        if kind == 1:
            total = line.get(s, 0) + c
            if total > limit and line.get(s, 0) <= limit:
                line.pop(s, None)
            line[s] = total  # viz: event
        elif s in line:
            line[s] -= c  # viz: back
            if line[s] <= 0:
                del line[s]
    return list(line.items())


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    events = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(n)]
    result = laundry_line(limit, events)
    print(len(result))
    for s, c in result:
        print(s, c)


main()
