import sys


# Wrong: counts ALL the cards first, then for every card adds the partners anywhere in the list.
# It removes the card itself, but every pair (i, j) is still found twice: once from i, once from j.
def count_pairs(a, target):
    top = max(a)
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    pairs = 0
    for x in a:
        need = target - x
        if 0 <= need <= top:
            pairs += cnt[need]
            if need == x:
                pairs -= 1
    return pairs


data = sys.stdin.buffer.read().split()
n, target = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(count_pairs(a, target))
