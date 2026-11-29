import sys

# Bug: sorts the times as they are written. Text is compared letter by letter, so "10:0:0"
# comes before "9:0:0" ('1' < '9') and "1:59:59" before "1:9:59" ('5' < '9').
data = sys.stdin.buffer.read().decode().split()
n = int(data[0])
times = sorted(data[1:1 + n])
out = []
for t in times:
    h, m, s = map(int, t.split(":"))
    out.append("%02d:%02d:%02d" % (h, m, s))
sys.stdout.write("\n".join(out) + "\n")
