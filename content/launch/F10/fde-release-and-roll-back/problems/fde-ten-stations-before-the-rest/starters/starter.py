import hashlib
import json


def bucket(version, name):
    """A fixed number from 0 to 99 for this release and this station."""
    digest = hashlib.sha256((version + "/" + name).encode("utf-8")).hexdigest()
    return int(digest, 16) % 100


def version_for(station, releases):
    # TODO: the newest release that this station may run
    return station["runs"]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([version_for(s, case["releases"]) for s in case["stations"]]))


main()
