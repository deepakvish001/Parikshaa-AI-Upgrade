A local array is part of the function's frame, so this puts about 4 MB on the stack before `main` does anything:

```
int main() {
    int a[1000000];        // 4 MB inside main's frame
    ...
}
```

On a 1 MB stack it crashes at once. On an 8 MB stack it fits, but a `long long` array of the same length (about 7.6 MB) leaves almost nothing, and an `int` array of 10^7 (about 38 MB) breaks it. A big memory limit does not help: it is a separate number. Move the array off the stack, in 1 of 3 ways:

```
const int MAXN = 1000005;
int a[MAXN];                 // C++: global, outside main, starts as all 0

vector<int> b(n);            // C++: the elements are on the heap, size from the input

int[] c = new int[n];        // Java: every array is on the heap
```

- **Global array (C++):** simple and fast, starts as 0. The size is fixed, so use the largest n plus a few cells.
- **`vector` (C++):** sized from the input; only a header of about 24 bytes sits in the frame. The best default.
- **`new`:** the only way in Java. In C++ plain `new int[n]` needs a `delete[]`, so prefer a `vector`.

These still count toward the memory limit; they only keep the stack safe. Worked example 3 uses them with 10^6 values.
