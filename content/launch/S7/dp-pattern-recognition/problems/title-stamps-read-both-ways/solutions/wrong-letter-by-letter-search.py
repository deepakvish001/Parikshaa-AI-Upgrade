import sys


def main():
    data = sys.stdin.read().split()
    s, a, b = data[0], int(data[1]), int(data[2])
    n = len(s)
    cost = [0] * (n + 1)
    for j in range(1, n + 1):
        cost[j] = cost[j - 1] + a
        for i in range(1, j):
            size = j - i
            found = False
            for p in range(0, i - size + 1):
                t = 0
                while t < size and s[p + t] == s[i + t]:
                    t += 1
                u = 0
                while u < size and s[p + u] == s[j - 1 - u]:
                    u += 1
                if t == size or u == size:
                    found = True
                    break
            if found:
                cost[j] = min(cost[j], cost[i] + b)
    print(cost[n])


main()
