import sys


def learner_trips(n, road):
    # road[i][j] is 'G', 'F' or '.'. Return (sum of trip lengths, pairs without a trip).
    to_g = str.maketrans("GF.", "100")
    to_f = str.maketrans("GF.", "010")
    ground = [int(row[::-1].translate(to_g), 2) for row in road]
    fly = [int(row[::-1].translate(to_f), 2) for row in road]
    for i in range(n):
        for j in range(n):
            if ground[i] >> j & 1:
                ground[j] |= 1 << i
            if fly[i] >> j & 1:
                fly[j] |= 1 << i
    everyone = (1 << n) - 1
    total = missing = 0
    for s in range(n):
        free = seen_free = seen = 1 << s
        flown = seen_flown = 0
        length = 0
        while (free or flown) and seen != everyone:
            length += 1
            by_ground = by_fly = 0
            while free:
                v = free.bit_length() - 1
                free ^= 1 << v
                by_ground |= ground[v]
                by_fly |= fly[v]
            while flown:
                v = flown.bit_length() - 1
                flown ^= 1 << v
                by_ground |= ground[v]
            free = by_ground & ~seen_free
            seen_free |= free
            flown = by_fly & ~(seen_free | seen_flown)
            seen_flown |= flown
            fresh = ((free | flown) & ~seen).bit_count()
            total += length * fresh  # viz: level
            seen |= free | flown
        missing += n - seen.bit_count()
    return total, missing


def main():
    data = sys.stdin.read().split()
    print(*learner_trips(int(data[0]), data[1:]))


main()
