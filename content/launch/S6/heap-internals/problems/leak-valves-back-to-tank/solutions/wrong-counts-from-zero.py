import sys


def valve_path(k):
    # Return the points from k back to the tank (point 1).
    path = []
    while k >= 1:
        path.append(k)  # viz: up
        k = (k - 1) // 2
    return path


def main():
    print(*valve_path(int(sys.stdin.read())))


main()
