## Problem

**How do you keep a growing list of names that the list itself owns?**

```text
Input          Output
7              yes
add meera      kabir
add kabir      2
add meera      none
remove meera   list
show 1         kabir
count          meera
show 5
```

Three names are added. Removing `meera` takes only the first one, which leaves `kabir` and `meera`. So `show 1` is `kabir`, the count is 2 and there is no fifth guest.

## Understand The Problem

- `names` is a `char **`: an array of pointers, each to its own block of letters.
- The name you receive lives in a buffer that is overwritten after the call.
- Removing keeps the order of the others.

> **Note:** there are two kinds of memory here, the pointer array and the strings, and both must be managed.

## Coming Up With The Solution

### Example 1: the buffer changes

Say the buffer holds `diya` and you store the buffer's address. The next command reads `neel` into the same buffer, and your list now says `neel` twice. Had you stored a copy, the first block would still hold `diya`. To remove `diya`, free that block and move the pointer to `neel` one place left.

**Why this example?** it shows why the list must copy the letters and not only the address.

### Brute force

Make a new pointer array of size `count + 1` on every add, copy the old pointers and free the old array. It is correct, but copies the whole array 3000 times.

### Optimal

Keep `cap`. When `count` reaches it, double it with `realloc`, keeping the result in a temporary pointer until you know it is not `NULL`. Then allocate `strlen(name) + 1` bytes, copy the name and store it. To remove, find the first equal name with `strcmp`, free it, shift the later pointers left and lower `count`. At the end free every string, then the array.

## Writing The Solution

Read the input, call `addGuest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: comparing names with `==`, which compares addresses, or forgetting the `+ 1` for the final zero byte.

**A list of strings owns both the array and every string in it.**
