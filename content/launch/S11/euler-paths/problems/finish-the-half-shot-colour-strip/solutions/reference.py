import sys


def finish_strip(k, L, shot):
    # Return the smallest finished strip that begins with shot, or "-1".
    total = k ** L
    nodes = total // k
    used = bytearray(total)
    code = 0
    for i, ch in enumerate(shot):
        code = (code * k + int(ch)) % total
        if i >= L - 1:
            if used[code]:
                return "-1"
            used[code] = 1
    left = total - (len(shot) - L + 1)
    pointer = [0] * nodes
    stack = [(code % nodes, -1)]
    digits = []
    while stack:
        node, came = stack[-1]
        d = pointer[node]
        base = node * k
        while d < k and used[base + d]:
            d += 1
        if d < k:
            pointer[node] = d + 1
            used[base + d] = 1
            stack.append(((base + d) % nodes, d))  # viz: go
        else:
            stack.pop()
            if came >= 0:
                digits.append(str(came))  # viz: back
    if len(digits) != left:
        return "-1"
    return shot + "".join(reversed(digits))


def main():
    data = sys.stdin.read().split()
    print(finish_strip(int(data[0]), int(data[1]), data[2]))


main()
