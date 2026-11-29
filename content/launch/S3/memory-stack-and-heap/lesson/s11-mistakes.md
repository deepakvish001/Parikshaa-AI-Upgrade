**"The limit is 256 MB, so a 40 MB local array is fine."** No. The stack has its own limit, usually 1 MB to 8 MB. Make it global, or use a `vector` or `new`.

**"Recursion depth is the number of calls."** No, it is the calls open at the same time. A recursion with 2^20 calls in total can be only about 20 deep; a chain of 10^6 calls is 10^6 deep.

**"`vector<int> v(n)` inside a function can overflow the stack."** Only its small header is in the frame; the n elements are on the heap.

**"Java has no stack overflow, because everything is on the heap."** Objects are, but every call still pushes a frame. A recursion 10^5 deep can throw `StackOverflowError`.

**"`ArrayList<Integer>` costs the same as `int[]`."** About 20 bytes per value instead of 4: for 10^7 values, about 191 MB instead of 38 MB.

**"10^4 is small, so a 10^4 × 10^4 table is small."** The sizes multiply: 10^8 cells, about 382 MB as `int`.

**"A crash on a tiny input means my logic is wrong."** Maybe, but look first for a big local array.
