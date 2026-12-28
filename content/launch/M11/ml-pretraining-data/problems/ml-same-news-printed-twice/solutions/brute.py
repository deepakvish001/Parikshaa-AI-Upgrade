import sys


def words_of(page):
    out = []
    cur = ""
    for ch in page:
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) + 32)
        if ("a" <= ch <= "z") or ("0" <= ch <= "9"):
            cur += ch
        else:
            if cur:
                out.append(cur)
            cur = ""
    if cur:
        out.append(cur)
    return out


def shingles_of(ws, k):
    if len(ws) < k:
        return [list(ws)]
    out = []
    for i in range(len(ws) - k + 1):
        s = ws[i:i + k]
        if s not in out:
            out.append(s)
    return out


def dedup_pages(pages, k, p):
    kept = []
    out = []
    for i in range(len(pages)):
        ws = words_of(pages[i])
        verdict = None
        for j, kw, ksh in kept:
            if kw == ws:
                verdict = "exact %d" % j
                break
        if verdict is None:
            sh = shingles_of(ws, k)
            best_j, best_c, best_u = 0, 0, 1
            for j, kw, ksh in kept:
                c = 0
                for a in sh:
                    for b in ksh:
                        if a == b:
                            c += 1
                u = len(sh) + len(ksh) - c
                if 100 * c >= p * u and (best_j == 0 or c * best_u > best_c * u):
                    best_j, best_c, best_u = j, c, u
            if best_j:
                verdict = "near %d" % best_j
            else:
                verdict = "keep"
                kept.append((i + 1, ws, sh))
        out.append(verdict)
    return out


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        n, k, p = map(int, data[at].split())
        for v in dedup_pages(data[at + 1:at + 1 + n], k, p):
            print(v)
        at += 1 + n


main()
