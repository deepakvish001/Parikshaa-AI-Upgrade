import sys


def solo_duty(shifts):
    # Sweep over arrivals (+g) and departures (-g). Between two event times nothing changes.
    # count = guards on duty; idsum = sum of their numbers. When count == 1, idsum IS the
    # lone guard's number. All events at one time are applied before the next piece is read.
    ev = []
    for g, l, r in shifts:
        ev.append((l, g))
        ev.append((r, -g))
    ev.sort()
    solo = [0] * 100001
    total, longest = 0, 0
    run_g, run_len = -1, 0  # the current unbroken solo stretch: whose, and how long
    count, idsum = 0, 0
    i, m = 0, len(ev)
    while i < m:
        t = ev[i][0]
        while i < m and ev[i][0] == t:
            g = ev[i][1]
            count += 1 if g > 0 else -1
            idsum += g
            i += 1
        if i == m:
            break
        length = ev[i][0] - t  # the piece [t, next event time)
        if count == 1:
            who = idsum
            total += length
            solo[who] += length
            if run_g == who:
                run_len += length  # the same guard is still alone: the stretch goes on
            else:
                run_g, run_len = who, length
            longest = max(longest, run_len)  # viz: solo
        else:
            run_g, run_len = -1, 0  # viz: gap
    best_g, best = -1, 0
    for g in range(1, 100001):
        if solo[g] > best:
            best_g, best = g, solo[g]
    return total, best_g, best, longest


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    shifts = [(int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])) for k in range(n)]
    print(*solo_duty(shifts))


main()
