import sys


def fewest_carts(n, k, q, cap, cnt, trips):
    # cnt[j] sacks weigh 2**j kg. Return one answer for each plan.
    order = sorted(cap, reverse=True)
    spaces = [0] * k
    demand = [0] * k
    total = 0
    for j in range(k - 1, -1, -1):
        total = total * 2 + cnt[j]
        demand[j] = total
        running = [0] * (n + 1)
        value = 0
        for i in range(n):
            value += order[i] >> j
            running[i + 1] = value
        spaces[j] = running
    answers = []
    for limit in trips:
        hired = 0
        for j in range(k - 1, -1, -1):
            need = (demand[j] + limit - 1) // limit if j == 0 else 0
            if hired <= n and spaces[j][hired] < need:
                low, high = hired + 1, n + 1
                while low < high:
                    mid = (low + high) // 2
                    if spaces[j][mid] >= need:
                        high = mid
                    else:
                        low = mid + 1
                hired = low
        answers.append(hired if hired <= n else -1)  # viz: plan
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, q = data[0], data[1], data[2]
    cap = data[3:3 + n]
    cnt = data[3 + n:3 + n + k]
    trips = data[3 + n + k:]
    print(*fewest_carts(n, k, q, cap, cnt, trips))


main()
