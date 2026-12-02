Examples 1 and 2 sit in the sections they teach. Here they are side by side with the 3rd, so you can pick 1 and run it again.

| program | section | what it shows | what it prints |
|---|---|---|---|
| example 1: a measured anti-hash test | worst case | 85500 multiples of 172933 in 1 bucket | B, the fullest bucket, 85500000 compares |
| example 2: composite keys | composite keys | 6 key recipes on 6 tickets | distinct keys and the first clash per recipe |
| example 3: the Integer cache | this section | `==` and `equals` for 127 and 128 | true or false for each comparison |
| the dry-run program | dry run | 5 keys in 7 buckets, plain and mixed | each bucket and each compare |

**Worked example 3: the Integer cache.** The Java program boxes 127 2 times and 128 2 times and compares each pair with `==` and with `equals`. Then it counts key 5 in 2 maps, `morning` and `evening`, 128 times each, and compares `get(5) == get(5)` when both counts are 127 and again when they are 128. The output reads true for 127, false for 128 with `==`, and true for `equals` and for the `int` comparison every time.

C++ has no boxing, so the C++ program builds a model of it. A `Box` is a pointer to an object holding an `int`. `valueOf` returns 1 of 256 shared boxes for −128 to 127, and a new box for every other value, which is what Java's `Integer.valueOf` does. `sameObject` compares pointers, like Java's `==`; `sameValue` compares the numbers inside, like `equals`. Both programs print the same 6 lines. Reading the C++ model is a good way to see that a Java `Integer` variable holds a reference, not a number.

**Guess first.** In example 1, what is the fullest bucket if you insert only 85000 keys? B is still 85229, and 172933 % 85229 = 2475, so the keys spread over different buckets: the fullest holds 1 key, not 85000. In example 3, what does `==` say for −128? true, because −128 is in the cache.

**Change them.** In example 1, change `P` to 172935: the keys no longer share bucket 0 (the fullest bucket holds 1 key), and the plain map is fast again. That is why an anti-hash test is made for 1 library. In example 2, change `1000003` to `10`: the 64-bit recipe now clashes too, because seats go up to 40000. In example 3, start both counts at 200 instead of 0: now `get == get` is false on every line, because no count is inside the cache.
