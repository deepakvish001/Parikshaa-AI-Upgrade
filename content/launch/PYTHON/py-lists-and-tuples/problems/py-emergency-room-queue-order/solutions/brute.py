import sys


def before(a, b):
    if a[1] != b[1]:
        return a[1] > b[1]
    old_a = a[2] >= 60
    old_b = b[2] >= 60
    if old_a != old_b:
        return old_a
    if a[3] != b[3]:
        return a[3] < b[3]
    return a[0] < b[0]


def triage(patients):
    result = []
    for p in patients:
        at = 0
        while at < len(result) and before(result[at], p):
            at += 1
        result.insert(at, p)
    return result


data = sys.stdin.read().split()
patients = []
for i in range(int(data[0])):
    name, s, a, t = data[1 + 4 * i:5 + 4 * i]
    patients.append((name, int(s), int(a), int(t)))
print(" ".join(p[0] for p in triage(patients)))
print(" ".join(p[0] for p in patients))
