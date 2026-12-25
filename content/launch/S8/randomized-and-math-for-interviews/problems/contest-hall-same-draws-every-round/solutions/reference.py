import sys


def seating_after(n, draws, rounds):
    # draws[0] is d_n, draws[1] is d_(n-1), ... Return the list for seats 1..n.
    ans = [0] * (n + 1)
    come = list(range(n + 1))
    for i in range(n, 1, -1):
        j = draws[n - i]
        come[i], come[j] = come[j], come[i]  # viz: swap
    for start in range(1, n + 1):
        if ans[start]:
            continue
        cycle = [start]
        while come[cycle[-1]] != start:
            cycle.append(come[cycle[-1]])
        length = len(cycle)
        shift = rounds % length
        for k in range(length):
            ans[cycle[k]] = cycle[(k + shift) % length]  # viz: place
    return ans[1:]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*seating_after(data[0], data[2:], data[1]))


main()
