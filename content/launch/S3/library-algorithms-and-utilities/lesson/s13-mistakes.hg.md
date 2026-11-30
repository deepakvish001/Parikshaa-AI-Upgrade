**"`lower_bound` index lautata hai."** Ye iterator lautata hai: `lower_bound(...) - v.begin()` likho.

**"`lower_bound` x dhoondhta hai."** Ye pehla element ≥ x dhoondhta hai, shayad x se bada, shayad `end`. `it != v.end() && *it == x` check karo.

**"`Arrays.binarySearch` pehla x deta hai."** Ye koi bhi x deta hai: [2 4 4 4 7 9] me 4 ke liye 2, 1 nahi.

**"Miss par −(insertion point) milta hai."** −(insertion point) − 1 milta hai. `-r - 1` se decode karo.

**"`0` ke saath `accumulate` safe hai."** Total `int` hai. `0LL` use karo.

**"`unique` saare duplicates hataata hai."** Sirf padosi wale, aur ye size nahi badalta. Sort karo, phir erase.

**"`next_permutation` kisi bhi shuruaat se har kram deta hai."** Sirf shuruaat ke baad wale kram. Pehle sort karo, aur `do ... while` use karo.
