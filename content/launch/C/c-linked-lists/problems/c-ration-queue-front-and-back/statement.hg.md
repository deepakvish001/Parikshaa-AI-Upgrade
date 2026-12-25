Railway station ki reservation window par log line mein khade hain, har ek ke paas token number hai. Line `struct Person` nodes ki linked list hai, aage wala pehle:

`struct Person { int token; struct Person *next; };`

**Teen functions likho.** Har ek `malloc` se ek naya node banata hai aur baad mein line ka front return karta hai.

- `push_front(head, token)` insaan ko sabse aage khada karta hai.
- `push_back(head, token)` use sabse peeche khada karta hai.
- `insert_at(head, k, token)` use jagah `k` par khada karta hai, front se 1 se ginkar. Jo `k` par tha wo aur uske peeche sab ek kadam peeche ho jaate hain. Agar `k` line ki length plus ek se bada hai, to wo sabse peeche jaata hai.

Inke aas paas ka program likha hua hai. Har arrival ke baad wo list chalkar front aur back ka token print karta hai; ant mein poori line print karta hai.
