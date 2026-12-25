import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    n = int(data[0])
    queue = [int(x) for x in data[1:]]
    want = int(open(sys.argv[2]).read().split()[0])
    out = open(sys.argv[3]).read().split()
    if not out or not out[0].isdigit() or len(out[0]) > 6:
        fail("the first number must be the count of whistles")
    t = int(out[0])
    if t > want:
        fail(f"{t} whistles, but {want} are enough")
    if len(out) != t + 1:
        fail("expected one string for each whistle")
    for group in out[1:]:
        if len(group) != n or group.count("0") + group.count("1") != n:
            fail("each string needs n characters 0 or 1")
        queue = [v for v in queue if group[v - 1] == "0"] + [v for v in queue if group[v - 1] == "1"]
    if queue != list(range(1, n + 1)):
        fail("the queue is not in order at the end")
    if t < want:
        fail("fewer whistles than the reference")


main()
