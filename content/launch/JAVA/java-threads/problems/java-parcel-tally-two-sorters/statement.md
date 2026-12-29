Add a parcel's weight to its city's total in a shared map, while two threads do this at the same moment.

**Write `static void addParcel(ConcurrentHashMap<String, Integer> counts, String city, int weight)`.** It adds `weight` to the total of `city`. A city that is not in the map yet starts with `weight`. No parcel may be lost, even when both sorter threads book the same city together.

The program around it is written for you. It may hand you a map that is slow at reading, so that both sorters are inside your method at once.
