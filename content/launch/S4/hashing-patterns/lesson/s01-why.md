In S3 you met `unordered_map` and `HashMap`: what they store, how hashing works inside, and what they cost. This chapter is about **using** them. Most hash map questions in interviews and contests are built from 5 small patterns. Learn them once, and a new question turns into "which pattern is this?"

| what the question asks | pattern | key in the map | value in the map |
|---|---|---|---|
| do 2 values add up to T? | complement lookup | the value | how many, or the first index |
| which value is common, unique or repeated? | frequency map | the value | its count |
| how many pairs i < j share something? | count first, then add | the shared thing | how many so far |
| which items belong together? | grouping by a signature | the signature | the list of items |
| the values are small whole numbers | count array | the index itself | the count |

Each pattern turns "check every pair" into 1 pass. Checking every pair of n = 2·10^5 values is about 2·10^10 steps, far too slow for a 1 second limit. One pass is 2·10^5 map steps, and each step is O(1) on average.

You see these patterns in real systems too. A shop looks for 2 items that fit a budget exactly. A bank flags a card that is used too often. A spelling app groups words made of the same letters. A log counts pairs of events with the same key.

All 5 patterns ask one question at every step: **what do I need to remember about the items I have already seen?** The answer is a count, a first index or a list, and the map holds it.

> **Note:** The order of 2 lines decides most bugs in this chapter: look up first, then add the current item. We will meet it in every section.
