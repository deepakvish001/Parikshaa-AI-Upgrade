import sys


def wrapped_scroll(a, cap, ops):
    scroll = list(a)
    answers = []
    for op in ops:
        l, r = op[1], op[2]
        if op[0] == 1:
            piece = [scroll[i] for i in range(l - 1, r)]
            scroll = scroll[:op[3]] + piece + scroll[op[3]:]
            if len(scroll) > cap:
                scroll = scroll[len(scroll) - cap:]
        else:
            added = 0
            for i in range(l - 1, r):
                added += scroll[i]
            answers.append(added)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    cap = int(data[2])
    pos = 3
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 3, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, wrapped_scroll(a, cap, ops))))


main()
