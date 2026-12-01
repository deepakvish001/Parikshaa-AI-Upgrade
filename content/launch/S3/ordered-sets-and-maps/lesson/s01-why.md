Some questions need more than "is x there?". "Which is the cheapest flight at 18:00 or later?" "Which booked seat is nearest to seat 40?" "List every order between ₹500 and ₹900." A hash table keeps no order, so to find "the next bigger key" it must look at every key.

An **ordered** container keeps its keys sorted all the time: `set`, `multiset` and `map` in C++, `TreeSet` and `TreeMap` in Java. Insert, find and erase cost O(log n), and you can also ask for:

- the smallest and the largest key;
- the first key ≥ x, or the last key ≤ x;
- every key between a and b, in order.

For n = 2 · 10^5, log n is about 18. Many contest problems rated 900 to 1300 come down to "keep a sorted set and ask it the right question". This chapter covers the calls in both languages, the multiset, ranges, a look inside, and the traps.
