import sys


def count_pairs(a, target):
    # The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    top = 0
    for x in a:
        if x > top:
            top = x
    cnt = [0] * (top + 1)  # cnt[v] = how many cards BEFORE this one show v
    pairs = 0
    for x in a:
        need = target - x
        if 0 <= need <= top:
            pairs += cnt[need]  # viz: partner
        cnt[x] += 1  # viz: add
    return pairs


def main():
    data = sys.stdin.buffer.read().split()
    n, target = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(count_pairs(a, target)) + "\n")


main()
