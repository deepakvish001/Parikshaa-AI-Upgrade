import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        taus = [float(x) for x in data[at:at + q]]
        at += q
        loss = [0.0] * q
        enough = [0] * q
        odd_days = 0
        for _ in range(n):
            y = int(data[at])
            row = [int(x) for x in data[at + 1:at + 1 + q]]
            at += 1 + q
            for j in range(q):
                if row[j] >= y:
                    enough[j] += 1
                    loss[j] += (1 - taus[j]) * (row[j] - y)
                else:
                    loss[j] += taus[j] * (y - row[j])
            odd = False
            for i in range(q):
                for j in range(q):
                    if taus[i] < taus[j] and row[i] > row[j]:
                        odd = True
            odd_days += odd
        for j in range(q):
            print("%.6f %.6f" % (loss[j] / n, enough[j] / n))
        print(odd_days)


main()
