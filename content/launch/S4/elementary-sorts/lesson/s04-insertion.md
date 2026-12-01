**The idea.** This is how most people sort playing cards in their hand. The first item alone is a sorted list. Take the next item, the **key**. Walk left through the sorted part, and shift every item bigger than the key 1 place right. When you meet an item that is not bigger, or the start of the list, drop the key in the gap. Now the first 2 items are sorted. Repeat for items 2, 3, …, n - 1.

The promise of the loop: before step i, places 0 to i - 1 are sorted (but not final: a later key can still go in front of them).

**Shift, not swap.** Save the key in a variable first, then copy `a[j]` into `a[j + 1]` while `a[j] > key`. Each shift is 1 write. A version that swaps the key left step by step gives the same result, with 3 writes per step instead of 1.

**Why it is fast on nearly sorted data.** Each shift moves the key past 1 bigger item that was in front of it. That pair was an inversion, and after the shift it is not. Nothing else changes. So:

- the total number of shifts **equals the number of inversions**, the same number as bubble sort's swaps;
- each step makes 1 comparison more than its shifts, except a step whose key goes all the way to place 0; so comparisons ≤ shifts + (n - 1);
- the time is **O(n + inversions)**.

A sorted list has 0 inversions: n - 1 comparisons and 0 shifts, O(n). A reversed list has n(n - 1)/2: O(n²). If every item is at most k places from its sorted place, each item is in at most k inversions with the items after it, so there are at most n · k inversions and the sort is O(n · k). For k = 10 and n = 2 · 10^5 that is about 2 · 10^6 steps: fast.

Insertion sort also handles the turtle that slows bubble sort: `2 3 4 5 6 1` has 5 inversions, so the key 1 shifts 5 times in the last step and the work is done.

**Worked example 3.** A librarian in Mysuru puts 6 returned books back by shelf number. The program runs insertion sort on 4 lines of books and prints the shifts, the inversions counted the slow way (every pair), and the comparisons. Shifts and inversions are equal every time: 0 for a sorted line, 3 when neighbours are swapped, 5 for the turtle, 15 for a reversed line. The comparisons are 5, 7, 9 and 15.
