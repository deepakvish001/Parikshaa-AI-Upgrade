import sys


def worst_leave(day, shifts):
    # shifts[i] = (start, end) of doctor i + 1. Return (length, doctor).
    order = sorted((s, e, i + 1) for i, (s, e) in enumerate(shifts))
    top, who = -1, 0
    for j, (s, e, i) in enumerate(order):
        left = order[j - 1][1] if j > 0 else 0
        right = order[j + 1][0] if j + 1 < len(order) else day
        if right - left > top or (right - left == top and i < who):
            top, who = right - left, i
    return max(top, 0), who
    events = []
    for i, (s, e) in enumerate(shifts):
        events.append((s, 1, i + 1))
        events.append((e, -1, i + 1))
    events.sort()
    best = [0] * (len(shifts) + 1)
    count = mix = owner = run = zeros = free = 0
    at = k = 0
    while at < day:
        while k < len(events) and events[k][0] == at:
            count += events[k][1]
            mix ^= events[k][2]
            k += 1
        nxt = events[k][0] if k < len(events) else day
        length = nxt - at
        if count == 0:
            zeros += length
            run += length
            free = max(free, zeros)
        elif count == 1:
            if owner != 0 and owner != mix:
                run = zeros
            owner = mix
            run += length
            zeros = 0
        else:
            owner = run = zeros = 0
        best[owner] = max(best[owner], run)
        at = nxt  # viz: piece
    answer, doctor = -1, 0
    for i in range(1, len(shifts) + 1):
        if max(free, best[i]) > answer:
            answer, doctor = max(free, best[i]), i
    return answer, doctor


def main():
    data = list(map(int, sys.stdin.read().split()))
    shifts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(data[1])]
    print(*worst_leave(data[0], shifts))


main()
