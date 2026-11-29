import sys

MOD = 10 ** 9 + 7


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    digits = data[1]
    balance = 0
    total = 0
    for i in range(n):
        balance += digits[i] - 48                  # viz: add
        total = (total + balance) % MOD            # viz: total
    sys.stdout.write(f"{balance}\n{total}\n")


main()
