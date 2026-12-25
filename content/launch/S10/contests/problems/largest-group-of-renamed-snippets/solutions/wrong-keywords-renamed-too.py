import sys


M = (1 << 61) - 1
B = 911382323


def clone_group(n, m, code):
    # Return (size of the largest group, its smallest start position).
    prev = [-1] * n
    nxt = [n] * n
    last = {}
    code = [v if v > 0 else 200000 - v for v in code]
    for i, v in enumerate(code):
        if v > 0:
            if v in last:
                prev[i] = last[v]
                nxt[last[v]] = i
            last[v] = i
    power = [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * B % M

    def value(i, left):
        if code[i] < 0:
            return n - code[i]
        return i - prev[i] if prev[i] >= left else 0

    total = 0
    for i in range(m):
        total = (total + value(i, 0) * power[i]) % M
    count = {}
    first = {}
    for left in range(n - m + 1):
        key = total * power[n - left] % M
        count[key] = count.get(key, 0) + 1
        first.setdefault(key, left + 1)  # viz: group
        if left == n - m:
            break
        if code[left] < 0:
            total -= (n - code[left]) * power[left]
        else:
            j = nxt[left]
            if j < left + m:
                total -= (j - left) * power[j]
        total = (total + value(left + m, left + 1) * power[left + m]) % M
    size = max(count.values())
    return size, min(first[k] for k in count if count[k] == size)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*clone_group(data[0], data[1], data[2:]))


main()
