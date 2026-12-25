import sys


def main():
    data = sys.stdin.read().split()
    k, token = int(data[0]), data[1]
    lucky = 0
    for length in range(1, len(token) + 1):
        if int(token[:length]) % k == 0:
            lucky += 1
    print(lucky, int(token) % k)


main()
