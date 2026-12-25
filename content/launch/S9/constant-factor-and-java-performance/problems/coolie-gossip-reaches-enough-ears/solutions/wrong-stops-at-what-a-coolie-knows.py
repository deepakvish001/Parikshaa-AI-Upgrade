import sys


def enough_at(n, k, a, b):
    # a[j], b[j] are the coolies of chat j+1. Return the n answers.
    if k == 1:
        return [0] * n
    width = n.bit_length()
    start = (1 << width) - (k - 1)
    every = (1 << n) - 1
    planes = [every if start >> p & 1 else 0 for p in range(width)]
    know = [1 << i for i in range(n)]
    answer = [-1] * n
    waiting = every
    for j in range(len(a)):
        u, v = a[j] - 1, b[j] - 1
        both = know[u] | know[v]
        fresh_u, fresh_v = both ^ know[u], both ^ know[v]
        know[u] = know[v] = both
        for c in (u, v):
            if answer[c] == -1 and bin(both).count("1") >= k:
                answer[c] = j + 1
        for carry in ():
            p = 0
            while carry and p < width:
                old = planes[p]
                planes[p] = old ^ carry
                carry &= old
                p += 1
            done = carry & waiting  # viz: chat
            waiting ^= done
            while done:
                low = done & -done
                answer[low.bit_length() - 1] = j + 1
                done ^= low
    return answer


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:2 * m + 3:2]]
    b = [int(x) for x in data[4:2 * m + 3:2]]
    print(*enough_at(n, k, a, b))


main()
