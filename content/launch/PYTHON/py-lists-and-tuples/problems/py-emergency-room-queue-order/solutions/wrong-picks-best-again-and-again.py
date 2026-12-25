import sys


def triage(patients):
    left = list(patients)
    result = []
    while left:
        best = min(left, key=lambda p: (-p[1], p[2] < 60, p[3], p[0]))
        left.remove(best)
        result.append(best)
    return result


def main():
    data = sys.stdin.read().split()
    patients = []
    for i in range(int(data[0])):
        name, s, a, t = data[1 + 4 * i:5 + 4 * i]
        patients.append((name, int(s), int(a), int(t)))
    order = triage(patients)
    print(" ".join(p[0] for p in order))
    print(" ".join(p[0] for p in patients))


main()
