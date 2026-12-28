import sys


def share_out(n, clash, groups):
    """Groups 0 to groups - 1 for the valves so that no two clashing valves meet, or None."""
    place = [0] * n

    def go(c, used):
        if c == n:
            return True
        for g in range(min(used + 1, groups)):
            if all(place[b] != g or (b, c) not in clash for b in range(c)):
                place[c] = g
                if go(c + 1, max(used, g + 1)):
                    return True
        return False

    return place if go(0, 0) else None


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, p, limit = map(int, data[at:at + 4])
        at += 4
        entries = []
        for i in range(p):
            entries.append((int(data[at]), int(data[at + 1]), float(data[at + 2])))
            at += 3
        clash = {(a, b) for r, a, _ in entries for s, b, _ in entries if r == s and a < b}
        groups, place = 1, None
        while place is None:
            place = share_out(n, clash, groups)
            groups += place is None
        if groups > limit:
            print("Too many trials")
            return
        readings = []
        for g in range(groups):
            reading = [0.0] * m
            for r, c, value in entries:
                if place[c] == g:
                    reading[r] += value
            readings.append(reading)
        print(" ".join("%.6f" % readings[place[c]][r] for r, c, _ in entries))


main()
