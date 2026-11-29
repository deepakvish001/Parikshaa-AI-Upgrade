**"2 loops means O(n²)."** Only if one is **inside** the other. 2 loops one after another are O(n) + O(n) = O(n). Check whether the loops are nested before you multiply.

**"A loop inside a loop is always O(n²)."** Not always. If the inner loop has a fixed size, the total is O(n). If the inner loop doubles or halves, it is O(n log n). If it walks the multiples of i, it is also O(n log n). Count what the inner loop really does.

**"O(n²) with a small constant beats O(n log n)."** For small n, maybe. For n = 10^5, n² is 10^10 and n log n is about 1.7 · 10^6. No constant factor saves the n² solution there.

**"The code has 1 line inside the loop, so the loop is O(n)."** Only if that line is O(1). `s = s + c`, `v.erase(v.begin())`, `list.remove(0)` and passing a vector by value are each O(n) on their own.

**"Big-O tells me the running time in seconds."** It tells you how the time grows. To get seconds, put the largest n into the formula and use the budget of about 10^8 simple steps per second. That is a rough guide, not a promise.

**"Recursion is free in memory."** Every open call uses stack space. A recursion 10^6 calls deep uses O(n) space and may crash, even if the time is fine.

**"The input counts towards space complexity."** Usually it does not. Space complexity is the extra memory you add on top of the input.
