import sys


def script_stretches(ops):
    line = []
    answers = []
    for op in ops:
        if op[0] == 1:
            block = []
            for _ in range(op[2]):
                block.append(op[3])
            line = line[:op[1]] + block + line[op[1]:]
        else:
            line = line[:op[1] - 1] + line[op[2]:]
        best = run = stretches = 0
        for i in range(len(line)):
            if i > 0 and line[i] == line[i - 1]:
                run += 1
            else:
                run = 1
                stretches += 1
            best = max(best, run)
        answers.append(best)
        answers.append(stretches)
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    arity = [0, 3, 2]
    ops = []
    for _ in range(q):
        size = arity[int(data[pos])] + 1
        ops.append([int(x) for x in data[pos:pos + size]])
        pos += size
    res = script_stretches(ops)
    for i in range(0, len(res), 2):
        print(res[i], res[i + 1])


main()
