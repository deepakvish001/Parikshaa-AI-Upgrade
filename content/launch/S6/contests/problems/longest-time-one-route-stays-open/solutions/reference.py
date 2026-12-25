import sys


def longest_stay(n, u, v, l, r):
    # corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Return the number of minutes.
    order = sorted(range(len(u)), key=lambda i: -r[i])
    best = 0
    for start in sorted(set(l)):
        group = list(range(n + 1))
        for i in order:
            if r[i] - start + 1 <= best:
                break
            if l[i] > start:
                continue
            a = u[i]
            while group[a] != a:
                group[a] = group[group[a]]
                a = group[a]
            b = v[i]
            while group[b] != b:
                group[b] = group[group[b]]
                b = group[b]
            group[a] = b  # viz: join
            one = 1
            while group[one] != one:
                group[one] = group[group[one]]
                one = group[one]
            end = n
            while group[end] != end:
                group[end] = group[group[end]]
                end = group[end]
            if one == end:
                best = r[i] - start + 1  # viz: better
                break
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    u = data[2::4]
    v = data[3::4]
    l = data[4::4]
    r = data[5::4]
    print(longest_stay(n, u, v, l, r))


main()
