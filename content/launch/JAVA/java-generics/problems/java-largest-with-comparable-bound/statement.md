Write `static <T extends Comparable<? super T>> T runnerUp(List<T> items)`: return the **runner-up**, the largest item that is strictly smaller than the largest one.

"Smaller" and "larger" mean what `compareTo` says. If several items are equal to the runner-up, return the one that comes **first** in the list. If no item is smaller than the largest, return `null`.

Given: `Innings implements Comparable<Innings>` ranks more runs higher, and for equal runs fewer balls higher; `TailInnings extends Innings`. The program calls your method with lists of `Integer`, `String`, `Innings` and `TailInnings`, so it must compile for all four.
