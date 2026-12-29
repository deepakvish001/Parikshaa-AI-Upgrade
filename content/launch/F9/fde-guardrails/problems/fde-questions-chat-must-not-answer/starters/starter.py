import json


def off_topics(message, blocked, allowed):
    # TODO: walk over the words and take the longest phrase at each place
    return []


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(sorted(off_topics(c["message"], c["blocked"], c["allowed"])), sort_keys=True))


main()
