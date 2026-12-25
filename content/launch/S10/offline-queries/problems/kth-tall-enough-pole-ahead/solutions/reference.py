import sys


def find_poles(height, starts, needs, ks):
    # question j: start at pole starts[j], height at least needs[j], take the ks[j]-th one.
    n = len(height)
    tree = [0] * (n + 1)
    tall = sorted(range(n), key=height.__getitem__, reverse=True)
    top = 1 << (n.bit_length() - 1)
    answer = [-1] * len(starts)
    active = 0
    for j in sorted(range(len(starts)), key=needs.__getitem__, reverse=True):
        while active < n and height[tall[active]] >= needs[j]:
            i = tall[active] + 1
            while i <= n:
                tree[i] += 1  # viz: add
                i += i & -i
            active += 1
        rank, i = ks[j], starts[j] - 1
        while i > 0:
            rank += tree[i]
            i -= i & -i
        if rank <= active:
            pos, step = 0, top
            while step:
                if pos + step <= n and tree[pos + step] < rank:
                    pos += step
                    rank -= tree[pos]
                step //= 2
            answer[j] = pos + 1  # viz: found
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for x in find_poles(data[2:2 + n], rest[0:3 * q:3], rest[1:3 * q:3], rest[2:3 * q:3]):
        print(x)


main()
