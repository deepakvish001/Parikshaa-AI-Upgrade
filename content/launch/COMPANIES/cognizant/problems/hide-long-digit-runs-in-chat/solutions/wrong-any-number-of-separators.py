import sys


def hide_numbers(message, k):
    out = list(message)
    n = len(out)
    i = 0
    while i < n:
        if not message[i].isdigit():
            i += 1
            continue
        end, digits = i, 1
        while True:
            p = end + 1
            while p < n and message[p] in "-.":
                p += 1
            if p < n and message[p].isdigit():
                end = p
            else:
                break
            digits += 1
        if digits >= k:
            left = digits - 2
            for p in range(i, end + 1):
                if left and message[p].isdigit():
                    out[p] = "*"
                    left -= 1
        i = end + 1  # viz: block
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    print(hide_numbers(data[1], int(data[0])))


main()
