import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        a, n = data[2 * k + 1], data[2 * k + 2]
        start = 1 % n
        slow = start * a % n
        fast = slow * a % n
        while slow != fast:
            slow = slow * a % n
            fast = fast * a * a % n
        mu, slow = 0, start
        while slow != fast:
            slow = slow * a % n
            fast = fast * a % n
            mu += 1
        lam, fast = 1, slow * a % n
        while slow != fast:
            fast = fast * a % n
            lam += 1
        print(mu, lam)


main()
