import sys
import threading

# Wrong: a top boss gets level 0 ("nobody above them"), but the statement says level 1.
# Every level comes out one too small. (-1 marks "not known yet", since 0 is now used.)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    boss = [0] + [int(x) for x in data[1:1 + n]]
    level = [-1] * (n + 1)

    def level_of(i):
        if level[i] != -1:
            return level[i]
        if boss[i] == 0:
            level[i] = 0
            return 0
        level[i] = level_of(boss[i]) + 1
        return level[i]

    out = [level_of(i) for i in range(1, n + 1)]
    sys.stdout.write(" ".join(map(str, out)) + "\n" + str(max(out)) + "\n")


sys.setrecursionlimit(300000)
threading.stack_size(1 << 27)
t = threading.Thread(target=main)
t.start()
t.join()
