import sys


def refill_moves(k, a, b):
    # Return the list of picked bins (1..k) in order, or [-1].
    if sum(a) != sum(b):
        return [-1]
    low = 0
    for i in range(k):
        low = max(low, a[i] - b[i])
    rest = (a[0] - b[0]) % k
    for i in range(k):
        if (a[i] - b[i]) % k != rest:
            return [-1]
    m = low + (rest - low) % k
    due = []
    for step in range(m + 1):
        due.append([])
    for i in range(k):
        picks = (b[i] - a[i] + m) // k
        for t in range(picks):
            due[min(m, a[i] + k * t + 1)].append(i + 1)  # viz: deadline
    order = []
    for step in range(1, m + 1):
        for bin_no in due[step]:
            order.append(bin_no)  # viz: serve
        if len(order) > step:
            return [-1]
    return order


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    a = []
    b = []
    for i in range(k):
        a.append(int(data[1 + i]))
        b.append(int(data[1 + k + i]))
    order = refill_moves(k, a, b)
    if order == [-1]:
        print(-1)
        return
    print(len(order))
    if order:
        print(*order)


main()
