class ParcelFilter:
    def __init__(self, places, hashes):
        self.places, self.hashes = places, hashes
        self.marks = bytearray(places)

    def add(self, parcel):
        for h in self.hashes:
            self.marks[h(parcel)] = 1

    def maybe(self, parcel):
        for h in self.hashes:
            if not self.marks[h(parcel)]:
                return False
            break
        return True

    def marked(self):
        return sum(self.marks)

    def rebuild(self, parcels):
        self.marks = bytearray(self.places)
        for parcel in parcels:
            self.add(parcel)


# ---- The program around your class. ----
def make_hash(a, b, places):
    def place_of(parcel):
        return (a * parcel + b) % places
    return place_of


def main():
    q = int(input())
    places, k = map(int, input().split())
    hashes = []
    for _ in range(k):
        a, b = map(int, input().split())
        hashes.append(make_hash(a, b, places))
    guard = ParcelFilter(places, hashes)
    file = set()
    for _ in range(q - 1 - k):
        words = input().split()
        if words[0] == "clean":
            guard.rebuild(sorted(file))
        elif words[0] == "marked":
            print(guard.marked())
        else:
            parcel = int(words[1])
            if words[0] == "add":
                file.add(parcel)
                guard.add(parcel)
            elif words[0] == "gone":
                file.remove(parcel)
            elif guard.maybe(parcel):
                print("found" if parcel in file else "wasted read")
            else:
                print("lost" if parcel in file else "no read")


main()
