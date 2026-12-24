import sys


def longest_route(n, parent, km, mud):
    # parent[i], km[i], mud[i] describe the road of village i = 2..n.
    any_first = [0] * (n + 1)
    tar_first = [0] * (n + 1)
    best = 0
    for i in range(n, 1, -1):
        p = parent[i]
        branch = km[i] + (tar_first[i] if mud[i] else any_first[i])
        partner = tar_first[p] if mud[i] else any_first[p]
        best = max(best, branch + partner)  # viz: join
        any_first[p] = max(any_first[p], branch)
        if not mud[i]:
            tar_first[p] = max(tar_first[p], branch)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    parent = [0, 0] + data[1::3]
    km = [0, 0] + data[2::3]
    mud = [0, 0] + data[3::3]
    print(longest_route(n, parent, km, mud))


main()
