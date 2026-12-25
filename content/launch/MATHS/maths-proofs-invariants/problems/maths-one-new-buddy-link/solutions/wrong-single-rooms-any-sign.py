import sys


def one_link(n, value, edges):
    # value[i] belongs to room i + 1, edges holds pairs of room numbers. Return 0, 1 or -1.
    near = [[] for _ in range(n)]
    for a, b in edges:
        near[a - 1].append(b - 1)
        near[b - 1].append(a - 1)
    colour = [0] * n
    bad = []
    odd_group_exists = False
    for start in range(n):
        if colour[start]:
            continue
        colour[start] = 1
        group = [start]
        two_colour = True
        diff = total = 0
        for room in group:
            diff += colour[room] * value[room]  # viz: visit
            total += value[room]
            for other in near[room]:
                if not colour[other]:
                    colour[other] = -colour[room]
                    group.append(other)
                elif colour[other] == colour[room]:
                    two_colour = False
        if not two_colour:
            odd_group_exists = True
        if (diff != 0) if two_colour else (total % 2 != 0):
            bad.append((two_colour, len(group), diff, total))
    if not bad:
        return 0
    if len(bad) > 2:
        return -1
    if len(bad) == 1:
        two, size, _, total = bad[0]
        ok = two and total % 2 == 0 and (size >= 3 or odd_group_exists)
    else:
        one, size_one, diff_one, total_one = bad[0]
        two, size_two, diff_two, total_two = bad[1]
        if not (one and two):
            ok = (total_one + total_two) % 2 == 0
        elif size_one == 1 and size_two == 1:
            ok = abs(diff_one) == abs(diff_two)
        else:
            ok = abs(diff_one) == abs(diff_two)
    return 1 if ok else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    value = data[2: 2 + n]
    rest = data[2 + n:]
    edges = list(zip(rest[0::2], rest[1::2]))
    print(one_link(n, value, edges))


main()
