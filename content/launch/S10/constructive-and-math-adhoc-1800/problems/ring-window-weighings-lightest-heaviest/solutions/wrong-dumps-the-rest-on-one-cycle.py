import sys


def rebuild_ring(n, k, b):
    # Return [heaviest, a[0], ..., a[n-1]], or [-1].
    g = n
    r = k
    while r:
        g, r = r, g % r
    rise = [0] * n
    low = [0] * g
    high = [0] * g
    for start in range(g):
        at = start
        value = 0
        for step in range(n // g):
            rise[at] = value  # viz: walk
            low[start] = max(low[start], -value)
            high[start] = max(high[start], value)
            value += b[(at + 1) % n] - b[at]
            at = (at + k) % n
        if value != 0:
            return [-1]
    first = 0
    for j in range(k):
        first += rise[j]
    times = k // g
    rest = b[0] - first
    if rest % times != 0:
        return [-1]
    need = rest // times
    if need < sum(low):
        return [-1]
    shift = list(low)
    shift[0] += need - sum(low)
    top = 0
    for start in range(g):
        top = max(top, shift[start] + high[start])
    answer = [top]
    for i in range(n):
        answer.append(shift[i % g] + rise[i])
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    k = int(data[1])
    b = []
    for word in data[2:]:
        b.append(int(word))
    answer = rebuild_ring(n, k, b)
    print(answer[0])
    if len(answer) > 1:
        print(*answer[1:])


main()
