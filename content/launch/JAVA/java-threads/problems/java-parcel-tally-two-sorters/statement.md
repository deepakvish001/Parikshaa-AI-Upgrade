A post office keeps one shared tally: for every city, the total weight of parcels booked to it. Parcels arrive in pairs, and **two sorter threads add the two parcels of a pair at the same moment**.

**Write `static void addParcel(ConcurrentHashMap<String, Integer> counts, String city, int weight)`.** It adds `weight` to the total of `city`. A city that is not in the map yet starts with `weight`. No parcel may be lost, even when both sorters book the same city together.

The program around it is written for you. It may hand you a map that is slow at reading, so that both sorters are inside your method at once.
