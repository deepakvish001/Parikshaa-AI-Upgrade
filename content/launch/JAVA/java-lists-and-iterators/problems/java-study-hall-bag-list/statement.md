Write two methods on a `List<Integer> bags`, the room numbers of laundry bags in order of arrival. One room may have many bags.

- `static boolean cancel(List<Integer> bags, int room)`: remove only the room's **earliest** bag. Return `true`, or `false` if the room has no bag.
- `static int wash(List<Integer> bags, int place)`: take out the bag at position `place` (first is `1`). Return its room number, or `-1` if there is no such position.

The program adds bags, calls your methods, and prints the list at the end.
