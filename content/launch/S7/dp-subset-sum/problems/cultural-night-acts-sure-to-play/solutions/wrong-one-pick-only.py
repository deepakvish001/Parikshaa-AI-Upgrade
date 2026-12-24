import sys


def sure_acts(n, t, d):
    # Return None if no pick lasts t, else the acts that are in every pick.
    before = [[1] + [0] * t]
    after = [1] + [0] * t
    for x in d:
        row = before[-1][:]
        for s in range(x, t + 1):
            if before[-1][s - x]:
                row[s] = 1
        before.append(row)  # viz: front
    if not before[n][t]:
        return None
    left, pick = t, []
    for i in range(n - 1, -1, -1):
        if not before[i][left]:
            pick.append(i + 1)
            left -= d[i]
    if n > 0:
        return pick[::-1]
    sure = []
    for i in range(n - 1, -1, -1):
        if not any(before[i][a] and after[t - a] for a in range(t + 1)):  # viz: back
            sure.append(i + 1)
        for s in range(t, d[i] - 1, -1):
            if after[s - d[i]]:
                after[s] = 1
    return sure[::-1]


def main():
    data = sys.stdin.read().split()
    n, t = int(data[0]), int(data[1])
    sure = sure_acts(n, t, [int(x) for x in data[2:]])
    if sure is None:
        print(-1)
    else:
        print(len(sure))
        if sure:
            print(*sure)


main()
