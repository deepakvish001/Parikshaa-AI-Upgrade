import sys


def fault_chances(start, hit, false, which, rang):
    out = []
    p = round(start * 1000000)
    h = [round(x * 1000) for x in hit]
    f = [round(x * 1000) for x in false]
    for end in range(1, len(which) + 1):
        worn, fine = p, 1000000 - p
        for i in range(end):
            j = which[i]
            if rang[i] == 1:
                worn *= h[j]
                fine *= f[j]
            else:
                worn *= 1000 - h[j]
                fine *= 1000 - f[j]
        out.append(worn / (worn + fine))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        start, s, n = float(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        hit = [float(x) for x in data[at:at + s]]
        false = [float(x) for x in data[at + s:at + 2 * s]]
        at += 2 * s
        which = [int(x) for x in data[at:at + n]]
        rang = [int(x) for x in data[at + n:at + 2 * n]]
        at += 2 * n
        print(" ".join("%.6f" % x for x in fault_chances(start, hit, false, which, rang)))


main()
