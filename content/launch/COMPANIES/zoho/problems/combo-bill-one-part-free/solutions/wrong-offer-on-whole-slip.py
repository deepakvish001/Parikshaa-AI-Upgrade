import sys


def bill_total(slip):
    stack = []
    total, parts, cheap, k, number = 0, 0, 10 ** 18, 1, 0
    for ch in slip + "+":
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "*":
            k, number = number, 0
        elif ch == "(":
            stack.append((total, parts, cheap, k))
            total, parts, cheap, k = 0, 0, 10 ** 18, 1
        else:
            if number:
                part, number = k * number, 0
                total, parts, cheap, k = total + part, parts + 1, min(cheap, part), 1  # viz: add
            if ch == ")":
                price = total - cheap if parts >= 3 else total
                total, parts, cheap, k = stack.pop()
                part = k * price
                total, parts, cheap, k = total + part, parts + 1, min(cheap, part), 1  # viz: close
    return total - cheap if parts >= 3 else total


def main():
    print(bill_total(sys.stdin.readline().strip()))


main()
