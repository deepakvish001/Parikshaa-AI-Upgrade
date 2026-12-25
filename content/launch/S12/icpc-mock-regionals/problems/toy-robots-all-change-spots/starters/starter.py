import functools
import itertools


@functools.lru_cache(maxsize=None)
def small_block(m, K):
    # A short block is solved by trying every order.
    for q in itertools.permutations(range(m)):
        if all(v != i for i, v in enumerate(q)) and sum(abs(v - i) for i, v in enumerate(q)) == K:
            return q


def new_spots(n, K):
    # Return the new spots of the robots on spots 1..n, or [] if it is impossible.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
