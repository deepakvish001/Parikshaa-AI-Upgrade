import sys


def limit(k):
    def decorate(fn):
        used = 0

        def wrapper(*args, **kwargs):
            nonlocal used
            if used >= k:
                return None
            used += 1
            return fn(*args, **kwargs)
        return wrapper
    return decorate


runs = {"P": 0, "G": 0, "L": 0}


def platform(train):
    runs["P"] += 1
    return f"platform for {train} ({runs['P']})"


def gate(train):
    runs["G"] += 1
    return f"gate for {train} ({runs['G']})"


def late(train, minutes=5):
    runs["L"] += 1
    return f"{train} late by {minutes} ({runs['L']})"


def main():
    lines = sys.stdin.read().split("\n")
    a, b, q = map(int, lines[0].split())
    quota = limit(a)
    calls = {"P": quota(platform), "G": quota(gate), "L": limit(b)(late)}
    for line in lines[1:q + 1]:
        words = line.split()
        kwargs = {"minutes": int(words[2])} if len(words) == 3 else {}
        said = calls[words[0]](int(words[1]), **kwargs)
        print("silent" if said is None else said)
    print("runs", runs["P"], runs["G"], runs["L"])


main()
