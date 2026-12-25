import sys


def count_splits(a):
    # Return the number of allowed ways modulo 10^9 + 7.
    mod = 1000000007
    ways = 1
    prefix = [0, 1]
    stack = []
    held = 0
    for r, value in enumerate(a):
        while stack and stack[-1][0] <= value:  # viz: pop
            held -= stack.pop()[2]
        same = ways
        if stack and stack[-1][0] == value:
            same += stack[-1][3]
        stack.append((value, r, ways, same % mod))
        held += ways
        k = len(stack) - 1
        low, high = 0, k
        while low < high:
            mid = (low + high) // 2
            if stack[mid][0] > value:
                low = mid + 1
            else:
                high = mid
        after = stack[low - 1][1] + 1 if low else 0
        ways = (held + prefix[r + 1] - prefix[after] - same) % mod  # viz: add
        prefix.append((prefix[-1] + ways) % mod)
    return ways


def main():
    data = sys.stdin.read().split()
    print(count_splits([int(x) for x in data[1:]]))


main()
