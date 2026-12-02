import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    a = [0] + [int(x) for x in data[3:3 + n]]  # 1-based rates
    pos = 3 + n
    ol, orr, od = [0] * (m + 1), [0] * (m + 1), [0] * (m + 1)
    for j in range(1, m + 1):
        ol[j], orr[j], od[j] = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
    # Step 1: how many times is each order used? A bulletin x..y adds 1 to orders x..y:
    # +1 at x and -1 at y + 1 in a difference array, then a running sum.
    use = [0] * (m + 2)
    add = [0] * (n + 2)  # filled in step 2
    out = []  # filled in step 3
    for _ in range(k):
        x, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        use[x] += 1
        use[y + 1] -= 1  # viz: bulletin
    # Step 2: order j adds d[j] * times[j] to stalls l..r: again +at l, -at r + 1.
    times = 0
    for j in range(1, m + 1):
        times += use[j]
        add[ol[j]] += od[j] * times
        add[orr[j] + 1] -= od[j] * times  # viz: order
    # Step 3: a running sum of add gives the total increase of each stall.
    run = 0
    for i in range(1, n + 1):
        run += add[i]
        out.append(a[i] + run)  # viz: stall
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
