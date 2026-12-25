import sys


def main():
    data = iter(sys.stdin.read().split())
    s, k, w, q = (int(next(data)) for _ in range(4))
    at = [int(next(data)) for _ in range(k)]
    left = [0] * k
    money = [0] * k
    rides = [0] * k
    clock, count = 0, 0
    for _ in range(q):
        command = next(data)
        if command == "EARN":
            a = int(next(data))
            print(f"{rides[a-1]} {money[a-1]}" if 1 <= a <= k else "NO SUCH AUTO")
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
            elif left[a - 1]:
                print("BUSY", at[a - 1], t + left[a - 1])
            else:
                print("FREE", at[a - 1])
            continue
        start, end = int(next(data)), int(next(data))
        if not (1 <= start <= s and 1 <= end <= s):
            print("BAD STOP")
            continue
        if start == end:
            print("SAME STOP")
            continue
        able = []
        for i in range(k):
            drive = start - at[i] if start >= at[i] else s - at[i] + start
            if left[i] == 0 and drive <= w:
                able.append((drive, money[i], i))
        if not able:
            print("NO AUTO")
            continue
        drive, _, i = min(able)
        ride = end - start if end > start else s - start + end
        fare = 30 if ride <= 3 else 30 + 7 * (ride - 3)
        count += 1
        rides[i] += 1
        money[i] += fare
        left[i] = drive + ride
        at[i] = end
        print("BOOKED", count, i + 1, fare, t + drive)


main()
