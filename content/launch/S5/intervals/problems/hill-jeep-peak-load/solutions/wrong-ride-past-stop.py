import sys


# Wrong: thinks a group is still in the jeep on the stretch that starts at its stop b
# (as if passengers got on before others got off), so it subtracts c at b + 1.
def peak_load(groups, L):
    diff = [0] * (L + 2)
    for c, a, b in groups:
        diff[a] += c
        diff[b + 1] -= c
    load, best, first, times = 0, -1, -1, 0
    for s in range(L):
        load += diff[s]
        if load > best:
            best, first, times = load, s, 1
        elif load == best:
            times += 1
    return best, first, times


data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
groups = [(int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])) for k in range(n)]
print(*peak_load(groups, L))
