A hash table keeps an array of **buckets** and does 3 steps for every key:

1. **Hash:** a hash function turns the key into a number. The same key must always give the same number.
2. **Bucket:** `bucket = hash % buckets` picks 1 bucket.
3. **Look in that bucket only:** insert, find and erase never scan the rest.

If the keys spread evenly, each bucket holds about size ÷ buckets keys, a small constant. That is where O(1) on average comes from.

2 different keys can land in 1 bucket: with 8 buckets and the number itself as the hash, 13 and 21 both go to bucket 5. That is a **collision**. Collisions cannot be avoided, since there are far more keys than buckets; a good hash only keeps them rare and spread out.

A string hash must read every letter, so hashing a word of length L costs O(L), not O(1). The library does it for you: `std::hash` in C++, `hashCode()` in Java.

**Worked example 1: a weak hash and a better one.** 8 words go into 8 buckets. The weak hash adds the letter values (a = 1, b = 2, ...). The anagrams listen, silent, enlist and tinsel all sum to 79, so all 4 pile into bucket 7. The polynomial hash does `h = h · 131 + letter`, so the order of letters matters, and the same 8 words use 6 of the 8 buckets.

> **Note:** Even a good hash leaves some buckets empty and puts 2 keys in others. What matters is that no bucket gets long.
