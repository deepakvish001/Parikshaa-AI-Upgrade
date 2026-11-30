import sys

MAX_ID = 1000000


def odd_one_out(ids):
    # Count every badge, then return the one badge that was scanned an odd number of times.
    cnt = [0] * (MAX_ID + 1)
    for k in range(len(ids)):
        badge = ids[k]
        cnt[badge] += 1
        times = cnt[badge]  # viz: count
    for badge in range(1, MAX_ID + 1):
        if cnt[badge] % 2 == 1:
            return badge  # viz: found
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    ids = [int(x) for x in data[1:1 + n]]
    print(odd_one_out(ids))


main()
