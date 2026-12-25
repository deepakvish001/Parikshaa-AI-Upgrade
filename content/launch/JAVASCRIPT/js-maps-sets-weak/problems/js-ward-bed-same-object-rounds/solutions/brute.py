import sys

def main():
    lines = sys.stdin.read().split("\n")
    d = int(lines[0])
    seen = set()
    at = 1
    def beds(text):
        a = text.split()
        res = []
        for i in range(0, len(a), 2):
            b = (a[i], a[i + 1])
            if b not in res:
                res.append(b)
        return res
    def show(group):
        print(" ".join(a + "-" + b for a, b in group) if group else "none")
    for _ in range(d):
        morning = beds(lines[at].split(" ", 1)[1] if " " in lines[at] else "")
        night = beds(lines[at + 1].split(" ", 1)[1] if " " in lines[at + 1] else "")
        at += 2
        show([b for b in morning if b in night])
        show([b for b in morning if b not in night])
        show([b for b in night if b not in morning])
        seen.update(morning)
        seen.update(night)
        print(len(seen))

main()
