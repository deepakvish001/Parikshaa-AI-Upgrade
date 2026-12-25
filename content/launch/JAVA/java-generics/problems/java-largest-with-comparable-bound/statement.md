A cricket club keeps many kinds of lists: run scores, player names and innings cards. For each list the coach wants the **runner-up**: the best item that is strictly smaller than the largest one.

**Write the generic method `runnerUp`:**

`static <T extends Comparable<? super T>> T runnerUp(List<T> items)`

"Smaller" and "larger" mean what `compareTo` says. If several items are equal to the runner-up, return the one that comes **first** in the list. If there is no item smaller than the largest, return `null`.

The program gives you two classes. `Innings implements Comparable<Innings>` ranks more runs higher, and for equal runs fewer balls higher. `TailInnings extends Innings` is an innings of a lower-order batter. The program calls your method with lists of `Integer`, `String`, `Innings` and `TailInnings`, so it must compile for all four.
