## Problem

**How do you put an array of student records into an order with three rules?**

```text
Input    Output
3        2 90 5
1 70 2   3 80 1
2 90 5   1 70 2
3 80 1
```

The marks 70, 90 and 80 are all different. Sorted from high to low they give rolls 2, 3 and 1, and each line still shows that student's own absent days.

## Understand The Problem

- One element of the array is a whole record, so moving it moves all three members.
- The second and third rules matter only when the earlier ones tie.

> **Note:** roll numbers are different, so the order is always fully decided.

## Coming Up With The Solution

### Example 1: two ties

Take rolls 8, 6 and 2, all with 55 marks, absent 4, 1 and 4 days. Marks decide nothing. Roll 6 has the fewest absent days and goes first. Rolls 8 and 2 both have 4, so the smaller roll, 2, goes before 8. The order is 6, 2, 8.

**Why this example?** it needs all three rules one after another.

### Brute force

Scan the array for the best record that is left, copy it to a second array, and repeat. It is easy to trust but uses a second array of the same size.

### Optimal

Write one function that answers whether record `x` must stand before record `y`: first by marks, then by absent days, then by roll. Then run insertion sort on the array. Take the next record into a variable of type `Student`, shift the records that must come after it, and put it in the gap. Each shift is a struct assignment, which copies every member. With 1000 students this is at most about a million steps. The array is changed in place, so the caller sees the new order.

## Writing The Solution

Read the input, call `make_merit_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(1).

Common mistake: swapping only the marks while sorting; the list of marks looks right but stands beside the wrong roll numbers.

**Sort the records, never one column of them.**
