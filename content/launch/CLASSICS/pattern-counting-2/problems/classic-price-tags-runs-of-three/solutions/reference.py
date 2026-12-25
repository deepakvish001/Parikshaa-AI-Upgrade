import sys


def can_split(n, tokens):
    # Return True if the sorted tokens split into rows of 3 or more.
    left = {}
    for x in tokens:
        left[x] = left.get(x, 0) + 1
    need = {}
    for x in tokens:
        if left[x] == 0:
            continue
        left[x] -= 1
        if need.get(x, 0) > 0:
            need[x] -= 1
            need[x + 1] = need.get(x + 1, 0) + 1  # viz: extend
        elif left.get(x + 1, 0) > 0 and left.get(x + 2, 0) > 0:
            left[x + 1] -= 1
            left[x + 2] -= 1
            need[x + 3] = need.get(x + 3, 0) + 1  # viz: open
        else:
            return False
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print("YES" if can_split(n, data[1:n + 1]) else "NO")


main()
