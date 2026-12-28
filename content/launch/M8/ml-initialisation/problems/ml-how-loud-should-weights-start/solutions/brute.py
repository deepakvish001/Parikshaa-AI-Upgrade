import sys


def start_weights(raw, rule, form):
    rows = len(raw)
    columns = len(raw[0])
    if rule == "lecun":
        v = 1 / columns
    elif rule == "he":
        v = 2 / columns
    else:
        v = 2 / (rows + columns)
    out = []
    for row in raw:
        new = []
        for r in row:
            if form == "normal":
                new.append(r * v ** 0.5)
            else:
                a = (3 * v) ** 0.5
                new.append(-a + r * (a - -a))
        out.append(new)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rule, form, n_out, n_in = data[at], data[at + 1], int(data[at + 2]), int(data[at + 3])
        at += 4
        raw = []
        for _ in range(n_out):
            raw.append([float(x) for x in data[at:at + n_in]])
            at += n_in
        for row in start_weights(raw, rule, form):
            print(" ".join("%.8f" % w for w in row))


main()
