import json


def off_topics(message, blocked, allowed):
    words = "".join(c if c.isalnum() else " " for c in message.lower()).split()
    listed = {tuple(p.split()): None for p in allowed}
    for topic, phrases in blocked.items():
        for p in phrases:
            listed[tuple(p.split())] = topic
    longest = max(map(len, listed), default=0)
    if any(" " + p + " " in " " + " ".join(words) + " " for p in allowed):
        return []
    found, i = set(), 0
    while i < len(words):
        step = 1
        for size in range(min(longest, len(words) - i), 0, -1):
            key = tuple(words[i:i + size])
            if key in listed:
                found.add(listed[key])
                step = size
                break
        i += step
    return list(found - {None})


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(sorted(off_topics(c["message"], c["blocked"], c["allowed"])), sort_keys=True))


main()
