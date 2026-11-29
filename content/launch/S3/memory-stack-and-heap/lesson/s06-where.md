A local array is part of the function's frame. So this line puts 4 MB on the stack before `main` has done anything:

```
int main() {
    int a[1000000];        // 4 MB inside main's frame
    ...
}
```

On a 1 MB stack it crashes at once. On an 8 MB stack it fits, but it leaves little room, and a `long long` array of the same length (8 MB) or an `int` array of 10^7 (40 MB) breaks even that. The memory limit does not help: it is a separate, much bigger number.

Move the array off the stack. You have 3 good ways:

```
const int MAXN = 1000005;
int a[MAXN];                 // C++: global, outside main, starts as all 0

vector<int> b(n);            // C++: the elements are on the heap, size from the input

int[] c = new int[n];        // Java: every array is on the heap
```

- **Global array (C++).** Simple and fast. Its size is fixed, so use the largest n in the constraints plus a few extra cells. It starts filled with 0.
- **`vector` (C++).** The size can come from the input, so you use only what you need. Only a small header (about 24 bytes) sits in the frame. Prefer it for most code.
- **`new` (C++ and Java).** In Java this is the only way to make an array. In C++ plain `new int[n]` also works, but then you must `delete[]` it yourself, so a `vector` is the better habit.

All 3 still count toward the memory limit. They only stop the stack from overflowing. Worked example 3 shows the global array and the `vector` (and Java's `new`) with 10^6 values.
