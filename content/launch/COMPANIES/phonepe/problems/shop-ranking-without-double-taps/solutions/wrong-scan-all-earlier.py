import sys
def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, w = d[:3]
    counted = []
    for i in range(n):
        t, p, s, a = d[3 + 4 * i:7 + 4 * i]
        double = False
        for (t2, p2, s2, a2) in counted:
            if p2 == p and s2 == s and a2 == a and t - t2 <= w:
                double = True
        if not double:
            counted.append((t, p, s, a))
    rows = []
    for s in set(c[2] for c in counted):
        total = sum(c[3] for c in counted if c[2] == s)
        people = len(set(c[1] for c in counted if c[2] == s))
        rows.append((-total, -people, s))
    rows.sort()
    for total, people, s in rows[:k]:
        print(s, -total, -people)
main()
