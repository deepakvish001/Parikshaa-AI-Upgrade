import sys
import bisect


def main():
    data = sys.stdin.read().split()
    seen = {"1": [], "2": []}
    total = {"1": 0, "2": 0}
    for i in range(int(data[0])):
        who = data[1 + 2 * i]
        x = int(data[2 + 2 * i])
        s = seen[who]
        n = len(s)
        old = (n + 2) // 3
        beats = old == 0 or x > s[n - old]
        bisect.insort(s, x)
        have = old
        if beats:
            total[who] += x
            have += 1
        want = (n + 3) // 3
        if have > want:
            total[who] -= s[n + 1 - have]
        elif have < want:
            total[who] += s[n - have]
        print(s[n + 1 - want], total[who])


main()
