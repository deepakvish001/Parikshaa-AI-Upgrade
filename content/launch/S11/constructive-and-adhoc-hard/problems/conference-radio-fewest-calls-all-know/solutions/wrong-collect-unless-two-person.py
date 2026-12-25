import sys


def radio_calls(n, k):
    # Return the list of calls, each a list of keepers numbered from 1.
    if n == 1:
        return []
    if n <= k:
        return [list(range(1, n + 1))]
    gather = [[1] + list(range(a, min(n, a + k - 2) + 1)) for a in range(2, n + 1, k - 1)]
    if k > 2:
        return gather + gather
    calls = []
    if n > k * k:
        core = k * k
        gather = [[j % core + 1] + list(range(a, min(n, a + k - 2) + 1))
                  for j, a in enumerate(range(core + 1, n + 1, k - 1))]
        rows = [[i * k + j + 1 for j in range(k)] for i in range(k)]
        columns = [[i * k + j + 1 for i in range(k)] for j in range(k)]
        return gather + rows + columns + gather
    r = (n + k - 1) // k
    s = n - (r - 1) * k
    if r - 1 + s <= k:
        for i in range(r - 1):
            calls.append(list(range(i * k + 1, i * k + k + 1)))
        calls.append([i * k + 1 for i in range(r - 1)] + list(range((r - 1) * k + 1, n + 1)))
        rest = [i * k + j for i in range(r - 1) for j in range(2, k + 1)]
        informed = 1
    else:
        left = [(n - g + r - 1) // r for g in range(r)]
        for g in range(r):
            calls.append(list(range(g + 1, n + 1, r)))  # viz: group
        while min(left) > 0:
            call = []
            for g in range(r):
                left[g] -= 1
                call.append(g + 1 + left[g] * r)
            while len(call) < k and max(left) > 0:
                g = left.index(max(left))
                left[g] -= 1
                call.append(g + 1 + left[g] * r)
            calls.append(call)  # viz: mix
        informed = calls[r][0]
        rest = [g + 1 + j * r for g in range(r) for j in range(left[g])]
    for a in range(0, len(rest), k - 1):
        calls.append([informed] + rest[a:a + k - 1])
    return calls


def main():
    data = list(map(int, sys.stdin.read().split()))
    out = []
    for case in range(data[0]):
        calls = radio_calls(data[1 + 2 * case], data[2 + 2 * case])
        out.append(str(len(calls)))
        for c in calls:
            out.append("%d %s" % (len(c), " ".join(map(str, c))))
    print("\n".join(out))


main()
