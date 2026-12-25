import sys


def has_one_way_loop(step):
    # step[i] is the board of halt i. You may change the list.
    n = len(step)
    for i in range(n):
        if step[i] == 0:
            continue
        forward = step[i] > 0

        def jump(x):
            if x < 0:
                return -1
            y = (x + step[x]) % n
            if y == x or step[y] == 0 or (step[y] > 0) != forward:
                return -1
            return y

        slow = fast = i
        while True:
            slow, fast = jump(slow), jump(jump(fast))  # viz: move
            if slow < 0 or fast < 0:
                break
            if slow == fast:
                return True
        x = i
        while step[x] != 0 and (step[x] > 0) == forward:
            y = (x + step[x]) % n
            step[x], x = 0, y  # viz: wipe
    return False


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        step = [int(x) for x in data[pos + 1 : pos + 1 + n]]
        pos += 1 + n
        print("YES" if has_one_way_loop(step) else "NO")


main()
