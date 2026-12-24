import sys


def widest_position(codes):
    children = [{}]
    count = [0] * (sum(len(c) for c in codes) + 1)
    for code in codes:
        node = 0
        for d, ch in enumerate(code, 1):
            if ch not in children[node]:
                children[node][ch] = len(children)
                children.append({})
                count[d] += 1  # viz: grow
            node = children[node][ch]
    best = 1
    for d in range(2, len(count)):
        if count[d] > count[best]:
            best = d
    return best, count[best]


def main():
    data = sys.stdin.read().split()
    print(*widest_position(data[1:]))


main()
