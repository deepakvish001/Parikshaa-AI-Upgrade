In interviews, two pointers comes up as "a pair with a given sum in a sorted array", "3 numbers that sum to 0", "remove duplicates in place" and "merge 2 sorted arrays". It also hides inside other problems. "Is this string a palindrome?" walks `l` and `r` toward each other. "Is `s` hidden inside `t`, in order?" walks 1 pointer on each string.

A good answer follows a path. Give the brute force and its cost. Notice that the data is sorted, or can be. Say which move is safe, and why. Give the cost: O(n) for the walk, plus O(n log n) for a sort. Then name the edge cases: no pair, duplicates, 1 element, and overflow.

Interviewers often ask for the proof. Keep it short: "each step drops an element that cannot be in any answer, so the answer is never dropped."

In contests (ratings about 1000 to 1800, and ICPC), two pointers is often 1 step of a bigger idea. For example, count pairs with a sum in a range as `count(≤ R) - count(≤ L - 1)`, or match 2 lists after sorting both by a key.
