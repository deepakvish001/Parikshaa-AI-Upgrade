import sys


def steady_scores(n, c, queries):
    # c[1..n] are the designs, queries holds (l, r). Return one score a query.
    q = len(queries)
    block = max(1, int(n / q ** 0.5))

    def place(k):
        l, r = queries[k]
        b = l // block
        return b, -r if b & 1 else r

    count = [0] * (n + 1)
    at = [0] * (n + 2)
    score = 0
    left, right = 1, 0
    answer = [0] * q
    for k in sorted(range(q), key=place):
        l, r = queries[k]
        grow = []
        if l < left:
            grow = c[l:left]
            left = l
        if r > right:
            grow += c[right + 1:r + 1]
            right = r
        for design in grow:
            times = count[design] + 1
            count[design] = times
            at[times] += 1
            if times == score + 1 and at[times] >= times:
                score = times  # viz: rise
        shrink = []
        if l > left:
            shrink = c[left:l]
            left = l
        if r < right:
            shrink += c[r + 1:right + 1]
            right = r
        for design in shrink:
            times = count[design]
            count[design] = times - 1
            at[times] -= 1
            if times == score and at[times] <= times:
                score -= 1
        answer[k] = score  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    c = [0] + data[2:2 + n]
    it = iter(data[2 + n:])
    queries = list(zip(it, it))
    print("\n".join(map(str, steady_scores(n, c, queries))))


main()
