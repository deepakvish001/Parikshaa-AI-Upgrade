import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        V, n, q = map(int, rows[at])
        at += 1
        chats = []
        for r in rows[at:at + n]:
            chats.append(["<s>"] + [int(x) for x in r[1:]] + ["</s>"])
        at += n
        name = {V: "<s>", V + 1: "</s>"}
        for r in rows[at:at + q]:
            a, b = int(r[0]), int(r[1])
            a, b = name.get(a, a), name.get(b, b)
            both = after = 0
            for chat in chats:
                for i in range(len(chat) - 1):
                    if chat[i] == a:
                        after += 1
                        if chat[i + 1] == b:
                            both += 1
            print("%d %.6f" % (both, both / after if after else 0.0))
        at += q


main()
