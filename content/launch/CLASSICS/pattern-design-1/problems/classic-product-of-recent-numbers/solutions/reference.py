import sys


prod = [1]


def add(x):
    # Note one throw with x points.
    if x == 0:
        del prod[1:]  # viz: zero
    else:
        prod.append(prod[-1] * x)  # viz: add


def last_product(k):
    # Return the product of the last k points.
    if k >= len(prod):
        answer = 0
    else:
        answer = prod[-1] // prod[-1 - k]
    return answer  # viz: ask


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        op, v = data[1 + 2 * i], int(data[2 + 2 * i])
        if op == "+":
            add(v)
        else:
            out.append(last_product(v))
    print("\n".join(map(str, out)))


main()
