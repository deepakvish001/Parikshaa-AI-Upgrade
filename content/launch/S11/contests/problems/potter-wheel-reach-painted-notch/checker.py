import sys


def no(why):
    print(why)
    sys.exit(1)


def main():
    n, m, t = map(int, open(sys.argv[1]).read().split())
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if not got:
        no("empty output")
    try:
        nums = [int(x) for x in got]
    except ValueError:
        no("not an integer")
    best = int(want[0])
    if best == -1:
        if nums != [-1]:
            no("the answer is -1")
        return
    c = nums[0]
    if c < 0:
        no("there is a way, but the output says impossible")
    if len(nums) != c + 1:
        no("wrong amount of turn numbers")
    turns = nums[1:]
    if any(x < 1 or x > n for x in turns) or len(set(turns)) != c:
        no("turn numbers must be different and from 1 to n")
    if (n * (n + 1) // 2 - 2 * sum(turns)) % m != t:
        no("the dot does not stop at t")
    if c > best:
        no("more anticlockwise turns than needed")
    if c < best:
        no("fewer turns than the reference found: check the reference")


main()
