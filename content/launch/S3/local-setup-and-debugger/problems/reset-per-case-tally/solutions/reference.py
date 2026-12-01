import sys

MAXID = 10**6
# 1 counting list for the whole run: cleaning all 10^6 + 1 slots per case would be too slow,
# so every case puts back to 0 only the slots it touched.
cnt = [0] * (MAXID + 1)
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        votes = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        best_id, best_cnt = 0, 0  # reset for EVERY case
        for v in votes:
            cnt[v] += 1
            c = cnt[v]                                                         # viz: count
            if c > best_cnt or (c == best_cnt and v < best_id):
                best_id, best_cnt = v, c
        out.append(f"{best_id} {best_cnt}")                                    # viz: answer
        for v in votes:
            cnt[v] = 0                                                         # viz: clear
    sys.stdout.write("\n".join(out) + "\n")


main()
