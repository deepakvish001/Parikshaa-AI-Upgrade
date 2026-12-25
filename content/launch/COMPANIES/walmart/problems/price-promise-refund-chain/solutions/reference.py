import sys


def refunds(k, price):
    # Return a list: the total refund for a purchase on each day.
    n = len(price)
    final = price[:]
    result = [0] * n
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and price[stack[-1]] >= price[i]:
            stack.pop()  # viz: pop
        if stack and stack[-1] - i <= k:
            final[i] = final[stack[-1]]  # viz: take
        result[i] = price[i] - final[i]
        stack.append(i)  # viz: push
    return result


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    price = [int(x) for x in data[2:]]
    print(*refunds(k, price))


main()
