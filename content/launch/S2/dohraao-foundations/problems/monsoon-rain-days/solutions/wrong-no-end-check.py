import sys

# Wrong: compares the streak with the best only when a dry day ends it, so a streak that runs to the last day is never checked.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    rain = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    best_len, best_start = 0, 0
    cur_len, cur_start = 0, 0
    for i in range(n):
        if rain[i] > 0:
            if cur_len == 0:
                cur_start = i + 1
            cur_len += 1
        else:
            if cur_len > best_len:
                best_len, best_start = cur_len, cur_start
            cur_len = 0
    out.append(f"{best_len} {best_start}")
print("\n".join(out))
