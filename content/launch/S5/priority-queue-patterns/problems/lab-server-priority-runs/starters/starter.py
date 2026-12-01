import heapq
import sys


def run_order(a, d, p):
    # Job i arrives at a[i], runs for d[i] and has priority p[i] (bigger is more urgent).
    # Return (the run order as ids from 1, the total waiting time). When the server is free it
    # runs the waiting job with the highest priority, then the earliest arrival, then the
    # smallest id; if nobody is waiting it sits idle until the next arrival.
    # Suggested: sort by arrival, and a heap of the jobs that have arrived.
    # TODO: your code here
    return [], 0


def main():
    # read the input, solve, print
    pass


main()
