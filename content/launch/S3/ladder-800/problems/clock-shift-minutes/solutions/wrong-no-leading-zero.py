import sys

# Right time, wrong format: prints the hour and the minute as plain numbers, so 7:05 in
# the morning comes out as "7:5" instead of "07:05".
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(t):
    hh, mm = data[1 + 2 * k].split(b":")
    d = int(data[2 + 2 * k])
    new = (int(hh) * 60 + int(mm) + d) % 1440
    out.append(f"{new // 60}:{new % 60}")
sys.stdout.write("\n".join(out) + "\n")
