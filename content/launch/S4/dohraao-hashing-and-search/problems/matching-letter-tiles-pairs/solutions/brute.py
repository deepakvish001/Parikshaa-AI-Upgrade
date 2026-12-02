import sys
from collections import Counter


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    t = data[2]
    team_a = data[3:3 + n]
    team_b = data[3 + n:3 + n + m]
    want = Counter(t)
    ans = 0
    for a in team_a:
        for b in team_b:
            if Counter(a) + Counter(b) == want:
                ans += 1
    print(ans)


main()
