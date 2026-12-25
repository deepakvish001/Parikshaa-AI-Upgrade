import sys


def main():
    data = iter(sys.stdin.read().split())
    s, k, w, q = (int(next(data)) for _ in range(4))
    home = [int(next(data)) for _ in range(k)]
    # every accepted ride of every auto: (drop minute, drop stop, fare)
    rides = [[] for _ in range(k)]
    count, clock = 0, 0
    left = [0] * k  # minutes each auto is still busy

    def last(i):
        return rides[i][-1][:2] if rides[i] else (0, home[i])

    for _ in range(q):
        command = next(data)
        if command == "EARN":
            a = int(next(data))
            print(f"{len(rides[a-1])} {sum(r[2] for r in rides[a-1])}" if 1 <= a <= k else "NO SUCH AUTO")
            continue
        t = int(next(data))
        while clock < t:
            clock += 1
            for i in range(k):
                if left[i]:
                    left[i] -= 1
        if command == "WHERE":
            a = int(next(data))
            if not 1 <= a <= k:
                print("NO SUCH AUTO")
                continue
            minute, stop = last(a - 1)
            print(f"BUSY {stop} {t + left[a - 1]}" if left[a - 1] else f"FREE {stop}")
            continue
        start, end = int(next(data)), int(next(data))
        if not (1 <= start <= s and 1 <= end <= s):
            print("BAD STOP")
            continue
        if start == end:
            print("SAME STOP")
            continue
        arrive = []
        for i in range(k):
            free, stop = last(i)
            drive = start - stop if start >= stop else s - stop + start
            arrive.append((t + left[i] + drive, free, i))
        # try the pickup minutes one by one, as far as the rider will wait
        soonest = min(arrive)[0]
        chosen = None
        for minute in range(t, t + w + 1):
            if minute == soonest:
                chosen = sorted(x for x in arrive if x[0] == minute)[0]
                break
        if chosen is None:
            print("NO AUTO")
            continue
        pickup, _, i = chosen
        links, bridge, at = 0, False, start
        while at != end:
            bridge = bridge or at == s
            at = 1 if at == s else at + 1
            links += 1
        fare = links * (15 if bridge else 10)
        rides[i].append((pickup + links, end, fare))
        left[i] = pickup + links - t
        count += 1
        print("BOOKED", count, i + 1, fare, pickup)


main()
