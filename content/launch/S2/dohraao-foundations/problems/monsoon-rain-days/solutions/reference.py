import sys


def longest_rain(rain):
    # One walk: cur_* is the streak we are in, best_* is the longest streak so far (the first one on a tie).
    best_len, best_start = 0, 0
    cur_len, cur_start = 0, 0
    for i in range(len(rain)):
        if rain[i] > 0:
            if cur_len == 0:
                cur_start = i + 1  # a new streak starts on day i + 1
            cur_len += 1
            if cur_len > best_len:
                best_len = cur_len
                best_start = cur_start  # viz: best
        else:
            cur_len = 0
    return best_len, best_start


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        rain = [int(x) for x in data[pos:pos + n]]
        pos += n
        best_len, best_start = longest_rain(rain)
        line = str(best_len) + " " + str(best_start)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
