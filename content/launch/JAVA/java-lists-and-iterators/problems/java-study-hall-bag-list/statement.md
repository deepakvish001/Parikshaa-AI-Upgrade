The hostel laundry writes the room number of every bag in a list, in the order the bags arrive. One room may have many bags.

**Write two methods** that work on a `List<Integer> bags`:

- `static boolean cancel(List<Integer> bags, int room)`: the room takes back its **earliest** bag. Only that one entry is removed. Return `true`, or `false` when the room has no bag in the list.
- `static int wash(List<Integer> bags, int place)`: the bag at position `place` (the first is `1`) is taken out for washing. Return its room number, or `-1` when there is no such position.

The program adds bags, calls your methods, and prints the list at the end.
