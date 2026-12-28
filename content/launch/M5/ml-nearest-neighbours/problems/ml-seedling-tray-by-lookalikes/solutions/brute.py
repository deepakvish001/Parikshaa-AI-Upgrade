import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k = data[at:at + 3]
        at += 3
        rows = []
        for i in range(n):
            rows.append(data[at:at + d + 1])
            at += d + 1
        q = data[at:at + d]
        at += d
        picked = [False] * n
        votes = [0] * 10
        for _ in range(k):
            best, best_d = -1, None
            for i in range(n):
                if picked[i]:
                    continue
                far = 0
                for j in range(d):
                    far += (rows[i][j] - q[j]) ** 2
                if best_d is None or far < best_d:
                    best, best_d = i, far
            picked[best] = True
            votes[rows[best][d]] += 1
        winner = 0
        for tray in range(10):
            if votes[tray] > votes[winner]:
                winner = tray
        print(winner, votes[winner])


main()
