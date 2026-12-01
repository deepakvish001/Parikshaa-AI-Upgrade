You do not need fluent English to think aloud, only a few ready sentences. Here are 20, in script order. Swap in the words of your problem.

**Clarify**

1. "Let me repeat the problem in my own words."
2. "Can the input be empty, or is there always at least one element?"
3. "How large can n get, and can the values be negative?"
4. "If there is no valid answer, what should I return?"

**Example and brute force**

5. "Let me try a small example by hand first."
6. "The simplest way is to check every pair. That is O(n²) time."
7. "This works, but it is too slow for n up to 10^5."

**Improve**

8. "I notice that we compute the same sum again and again."
9. "If I sort the array first, I can use two pointers."
10. "This uses O(n) extra memory to save time. Is that okay?"
11. "I will use a hash map here, because a lookup is O(1) on average."

**Code**

12. "Shall I start coding, or would you like me to explain more?"
13. "I will write a helper function for this part."
14. "I am using a 64-bit integer, because the sum can pass 2^31."

**Test**

15. "Now let me walk through my code with the example."
16. "Let me check the edge cases: one element, all equal, and negative values."
17. "I found a bug: this loop should stop at n - 1. Let me fix it."

**Stuck, hints and wrap up**

18. "I am stuck on this part. Let me say what I know so far."
19. "Thanks, that helps. So you mean I can use the sorted order here?"
20. "So the final cost is O(n log n) time and O(1) extra memory."

> **Note:** Say each one out loud 3 times today.
