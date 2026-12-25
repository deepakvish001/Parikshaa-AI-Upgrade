import sys


def lit_boards(a, ops):
    rack = list(a)
    answers = []
    for op in ops:
        kind, l, r = op[0], op[1], op[2]
        piece = rack[l - 1:r]
        if kind == 1:
            rack[l - 1:r] = piece[::-1]
        elif kind == 2:
            rest = rack[:l - 1] + rack[r:]
            rack = rest[:op[3]] + piece + rest[op[3]:]
        else:
            tallest = seen = 0
            for height in piece:
                if height > tallest:
                    tallest = height
                    seen += 1
            answers.append(seen)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    q = int(data[1])
    pos = 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    arity = [0, 2, 3, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    print("\n".join(map(str, lit_boards(a, ops))))


main()
