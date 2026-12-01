Sorting is the most used tool in DSA. Put the data in order and many hard questions become easy: the median is in the middle, duplicates sit side by side, the 2 closest numbers are neighbours, and binary search starts to work.

C++ has `sort` and `stable_sort`; Java has `Arrays.sort` and `Collections.sort`. They are tested, fast and run in O(n log n). The skill is in telling the library **what order you want**. Numbers small to big is the default. "Highest score first, and on a tie, the name in dictionary order" needs a **comparator**: a small function that looks at 2 items and says which one comes first.

This chapter covers the library calls, lambdas (the short way to write a comparator), comparators with several keys, stable sort, and the traps. A wrong comparator can crash a C++ program, make Java throw an exception, or quietly give the wrong order. In Java, one sort call can even be pushed to O(n²) by a crafted test.
