import sys


def gift_bills(bill, mark):
    # Return the bill number for each mark, or -1.
    total = [0]
    for amount in bill:
        total.append(total[-1] + amount)
    answer = []
    for t in mark:
        low, high = 1, len(total)
        while low < high:
            mid = (low + high) // 2
            if total[mid] >= t:  # viz: look
                high = mid
            else:
                low = mid + 1
        answer.append(low if low < len(total) else -1)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    bill = [int(x) for x in data[2:2 + n]]
    mark = [int(x) for x in data[2 + n:]]
    print(*gift_bills(bill, mark))


main()
