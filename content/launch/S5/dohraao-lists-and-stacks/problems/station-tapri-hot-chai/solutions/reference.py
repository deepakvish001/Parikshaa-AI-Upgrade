import sys

# The glasses wait in a queue in the order they were made: glasses[head:] are still on the tray,
# the oldest at index head. A glass made at minute g is hot at minute t when t - g <= h.
glasses = []
head = 0
h = 0


def glass_ready(t):
    glasses.append(t)  # viz: ready


def serve_customer(t):
    global head
    # Throw away cold glasses from the front. A glass that is cold now stays cold for ever,
    # because the minutes only go up, so each glass is thrown away at most once.
    while head < len(glasses) and t - glasses[head] > h:
        cold = glasses[head]
        head += 1  # viz: throw
    if head == len(glasses):
        got = -1  # no hot glass on the tray
    else:
        got = glasses[head]  # the oldest glass that is still hot
        head += 1
    return got  # viz: serve


def main():
    global h
    data = sys.stdin.buffer.read().split()
    n, h = int(data[0]), int(data[1])
    out = []
    pos = 2
    for _ in range(n):
        kind, t = data[pos], int(data[pos + 1])
        pos += 2
        if kind == b"G":
            glass_ready(t)
        else:
            out.append(str(serve_customer(t)))
    sys.stdout.write("\n".join(out) + "\n")


main()
