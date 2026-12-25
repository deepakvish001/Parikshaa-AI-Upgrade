import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    crates = [0] + [int(x) for x in data[1::3]]
    left = [0] + [int(x) for x in data[2::3]]
    right = [0] + [int(x) for x in data[3::3]]
    out = []
    want = 0
    while True:
        total, seen = 0, False
        stack = [(1, 0)]
        while stack:
            pump, line = stack.pop()
            if line == want:
                total += crates[pump]
                seen = True
            if left[pump]:
                stack.append((left[pump], line + 1))
            if right[pump]:
                stack.append((right[pump], line))
        if not seen:
            break
        out.append(total)
        want += 1
    print(len(out))
    print(*out)


main()
