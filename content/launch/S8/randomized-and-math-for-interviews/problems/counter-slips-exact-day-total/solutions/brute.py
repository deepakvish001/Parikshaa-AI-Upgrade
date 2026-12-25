import sys


def main():
    sys.set_int_max_str_digits(0)
    data = sys.stdin.read().split()
    total = 0
    for amount in data[1:]:
        total += int(amount.replace(".", ""))
    print(f"{total // 100}.{total % 100:02d}")


main()
