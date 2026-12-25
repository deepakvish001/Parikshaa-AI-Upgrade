import sys


def badge_totals(k, kind, app):
    # Return the badge number after each event.
    unread = [0] * (k + 1)
    muted = [False] * (k + 1)
    total, shown = 0, []
    for c, a in zip(kind, app):
        if not muted[a]:
            total -= unread[a]
        if c == "P":
            unread[a] += 1
        elif c == "R":
            unread[a] = 0
        else:
            muted[a] = not muted[a]
        total += unread[a] if not muted[a] or c == "P" else 0
        shown.append(total)  # viz: event
    return shown


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    kind = data[2::2]
    app = [int(v) for v in data[3::2]]
    print("\n".join(map(str, badge_totals(k, kind, app))))


main()
