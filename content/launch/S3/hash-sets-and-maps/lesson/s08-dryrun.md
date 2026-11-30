We run our own small hash set with chaining: 4 buckets, `bucket = key % buckets`, a new key at the end of its chain. For the demo the table doubles when the size reaches 1.5 times the buckets, so the 6th key triggers a rehash. (Real libraries use 1.0 or 0.75; 1.5 keeps the picture small.)

| Key | 12 | 7 | 5 | 16 | 9 | 15 |
|---|---|---|---|---|---|---|
| key % 4 | 0 | 3 | 1 | 0 | 1 | 3 |
| key % 8 | 4 | 7 | 5 | 0 | 1 | 7 |

Before the rehash, buckets 0, 1 and 3 hold 2 keys each and bucket 2 is empty. After it only bucket 7 holds 2 keys, and finding 9 drops from 2 checks to 1. A miss, like 4, checks only its own bucket.
