import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[:3]
    m, r = data[3::2], data[4::2]
    queue = []
    dp = total = head = 0
    for i in range(1, n + 1):
        a, b = r[i - 1], dp - r[i - 1] * total
        while len(queue) - head > 1:
            a1, b1, _ = queue[-2]
            a2, b2, _ = queue[-1]
            if a1 != a and (b - b1) * (a1 - a2) <= (b2 - b1) * (a1 - a):
                queue.pop()
            else:
                break
        queue.append((a, b, i - 1))
        total += m[i - 1]
        while queue[head][2] < i - K:
            head += 1
        while len(queue) - head > 1 and queue[head + 1][0] * total + queue[head + 1][1] <= queue[head][0] * total + queue[head][1]:
            head += 1
        dp = queue[head][0] * total + queue[head][1] + F
    print(dp)


main()
