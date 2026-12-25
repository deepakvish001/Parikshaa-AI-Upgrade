import sys


def next_duty(starts, ends):
    n = len(starts)
    order = sorted(range(n), key=lambda i: starts[i])
    times = [starts[i] for i in order]
    answer = []
    for end in ends:
        low, high = 0, n
        while low < high:
            mid = (low + high) // 2
            if times[mid] < end:
                low = mid + 1
            else:
                high = mid
        answer.append(order[low] + 1 if low < n else -1)  # viz: found
    return answer


def main():
    data = sys.stdin.read().split()
    starts = [int(x) for x in data[1::2]]
    ends = [int(x) for x in data[2::2]]
    print(*next_duty(starts, ends))


main()
