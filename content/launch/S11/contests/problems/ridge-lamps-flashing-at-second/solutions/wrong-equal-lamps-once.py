import sys


B = 320
T = 100000


def count_flashes(events):
    # events is a list of (type, a, b). Return the answers of the questions.
    small = [[0] * p for p in range(B + 1)]
    second = [0] * (T + 1)
    lamps, found = [], []
    for kind, a, b in events:
        if kind == 3:
            total = second[a] + sum([small[p][a % p] for p in range(1, B + 1)])
            found.append(total)  # viz: ask
            continue
        if kind == 1:
            p, r, step = a, b, 1
            lamps.append((p, r))
        else:
            (p, r), step = lamps[a - 1], -1
        if p <= B:
            small[p][r] = 1 if step > 0 else 0  # viz: small
        else:
            for s in range(r, T + 1, p):
                second[s] += step  # viz: large
    return found


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    events = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(1, 3 * q + 1, 3)]
    print("\n".join(map(str, count_flashes(events))))


main()
