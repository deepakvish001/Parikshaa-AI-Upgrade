import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # The set keeps each roll number once, and "is r there?" costs O(1) on average.
    have = set(a)
    best = 0
    # Loop over the set, not the list: a repeated roll number must not be counted twice.
    for x in have:
        # x starts a run only when x - 1 is missing. Every other x is inside some run
        # and is counted when we walk up from that run's start.
        if x - 1 not in have:
            y = x  # viz: start
            while y + 1 in have:
                y += 1  # viz: extend
            length = y - x + 1
            best = max(best, length)  # viz: best
    sys.stdout.write(f"{best}\n")


main()
