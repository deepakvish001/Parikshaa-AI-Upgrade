import sys

# Bug: tries to do it in 1 pass with counts "so far". It keeps a candidate; when the candidate's
# letter comes again, it waits for the next brand-new letter. Letters it already passed that are
# still unique are forgotten: on "kolkata" it drops k, never goes back to o, and prints -1.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for t in range(q):
    s = data[1 + t]
    cnt = {}
    cand = -1
    for i, ch in enumerate(s):
        cnt[ch] = cnt.get(ch, 0) + 1
        if cand == -1 and cnt[ch] == 1:
            cand = i
        elif cand != -1 and s[cand] == ch:
            cand = -1
    out.append(cand + 1 if cand != -1 else -1)
sys.stdout.write("\n".join(map(str, out)) + "\n")
