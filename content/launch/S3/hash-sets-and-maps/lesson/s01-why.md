Many problems ask the same small question again and again: "have I seen this before?", "how many times?", "where was it?". A plain array answers fast only when the keys are small numbers, say 0 to 10^6. For words, numbers up to 10^9 or IDs like "AB-1234", you need a **hash table**: `unordered_set` and `unordered_map` in C++, `HashSet` and `HashMap` in Java.

A hash table does insert, find and erase in O(1) time on average, whatever the key. That turns many O(n²) "check every pair" loops into 1 pass in O(n): counting votes, the first repeated roll number, two sum, grouping words.

This chapter opens the box: how a key becomes a bucket, what happens when 2 keys want the same bucket, and why growing the table is still cheap. Then the everyday patterns, the C++ and Java calls with their traps, and when a sorted container is better. 1 warning up front: O(1) is the **average**. The worst case is O(n) per operation.
