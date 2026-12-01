import sys
import threading

# The chain can be 10^5 runners long, so the recursion is up to 100001 calls deep.
# We raise Python's call limit and run the work in a thread with a 64 MB stack.
sys.setrecursionlimit(300000)
threading.stack_size(1 << 26)

v = []
nxt = []


def relay_total(i):
    # Base case: runner 0 does not exist; the race has ended, so nothing is left to add.
    if i == 0:
        return 0  # viz: base
    here = v[i]
    # Leap of faith: relay_total(nxt[i]) is the total from the next runner to the end.
    rest = relay_total(nxt[i])
    total = here + rest  # viz: combine
    return total


def main():
    global v, nxt
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [0] + [int(x) for x in data[1:n + 1]]
    nxt = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    sys.stdout.write(str(relay_total(1)) + "\n")


worker = threading.Thread(target=main)
worker.start()
worker.join()
