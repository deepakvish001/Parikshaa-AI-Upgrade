import sys
import threading

# The chain can be 10^5 runners long: a recursive solution needs a high call limit and a big stack.
sys.setrecursionlimit(300000)
threading.stack_size(1 << 26)

v = []
nxt = []


def relay_total(i):
    # Return the total kms from runner i to the end of the chain (runner 0 means the race has ended).
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


worker = threading.Thread(target=main)
worker.start()
worker.join()
