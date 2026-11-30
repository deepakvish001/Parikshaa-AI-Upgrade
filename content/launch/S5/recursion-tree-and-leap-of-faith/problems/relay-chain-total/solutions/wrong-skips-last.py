import sys
import threading

sys.setrecursionlimit(300000)
threading.stack_size(1 << 26)

v = []
nxt = []


# Wrong: it stops when the NEXT runner is 0, and returns 0 there, so the last runner of the
# chain (the one who hands to 0) never adds his kms. Every answer misses the last runner.
def relay_total(i):
    if nxt[i] == 0:
        return 0
    return v[i] + relay_total(nxt[i])


def main():
    global v, nxt
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [0] + [int(x) for x in data[1:n + 1]]
    nxt = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    print(relay_total(1))


worker = threading.Thread(target=main)
worker.start()
worker.join()
