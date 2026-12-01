The last chapter's template answers 1 question: is x in the sorted array, and where? Real questions are rarely that clean. They sound like this:

- A railway chart lists bookings sorted by coach. **Where does coach 8 start, and where does it end?**
- A sorted price list has repeats. **How many items cost exactly 499? How many cost from 200 to 500?**
- A sorted log wrapped around at midnight, so it starts in the middle. **Where is the turn, and is the entry for 03:15 in it?**
- Readings go up and then down, like the height along a ghat road. **Where is the top?**
- 2 sections of a class have sorted mark lists. **What is the median of all the students, without merging the lists?**

None of these is "find x". Each one asks for a **boundary**: the place where something changes. Before the boundary a yes/no question has the answer no; from the boundary on, the answer is yes. Binary search finds that place in O(log n) steps, as long as the answer flips only once.

This chapter keeps the course template: a closed range `lo..hi`, `while (lo <= hi)`, and `mid = lo + (hi - lo) / 2`. 1 small change does all the work. We keep an answer variable `ans`, and we do **not** stop at the first match. You met this at the end of the last chapter as `lowerBound`. Here it grows into 1 tool, **first true**, and its mirror, **last true**, and we use them for every question above.

In contests these ideas show up at ratings 1200 to 1600, in problems that say "first", "last", "how many", "the earliest day" or "the k-th". In interviews, first and last occurrence, the rotated array and the peak element are among the most asked binary search questions. The 20 practice problems after this lesson use every section, so read them in order.
