import sys
from bisect import bisect_left, bisect_right


def signals_checked(n, maker, rides):
    # maker[i] is the company of signal i + 1; a ride is (l, r, a, b). Return the list of answers.
    where = [[] for _ in range(n + 1)]
    for i in range(n):
        where[maker[i]].append(i + 1)
    groups = {}
    for number, (l, r, a, b) in enumerate(rides):
        pair = (len(where[a]), a), (len(where[b]), b)
        groups.setdefault((min(pair)[1], max(pair)[1]), []).append(number)
    answers = [0] * len(rides)
    for (few, many), numbers in groups.items():
        short, long = where[few], where[many]
        spot = []
        gaps = []
        full = 0
        before = 0
        for p in short:
            here = bisect_left(long, p)  # viz: place
            if here != before:
                full += 1
                before = here
            spot.append(here)
            gaps.append(full)
        for number in numbers:
            l, r, a, b = rides[number]
            left, right = bisect_left(long, l), bisect_right(long, r)
            i, j = bisect_left(short, l), bisect_right(short, r) - 1
            if i > j:
                answers[number] = 1 if a == many and left < right else 0
                continue
            starts = left < spot[i]
            runs = 1 + 2 * (gaps[j] - gaps[i]) + starts + (spot[j] < right)
            first = many if starts else few
            answers[number] = runs if first == a else runs - 1
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[:2]
    maker = data[2:2 + n]
    rest = data[2 + n:]
    rides = list(zip(rest[::4], rest[1::4], rest[2::4], rest[3::4]))
    print("\n".join(map(str, signals_checked(n, maker, rides))))


main()
