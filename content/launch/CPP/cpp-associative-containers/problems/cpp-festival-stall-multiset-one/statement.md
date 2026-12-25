At a Diwali fair, a sweet stall keeps packed boxes on the counter. Each box has a weight in grams, and many boxes may have the same weight. The stall is stored as a `multiset<int>`.

**Write the function `bool sellOne(multiset<int>& stall, int w)`.** If there is a box of exactly `w` grams, remove **only one** such box and return `true`. If there is none, change nothing and return `false`.

The program around it is written for you. It adds boxes, calls your function, and after every step prints what is on the counter.
