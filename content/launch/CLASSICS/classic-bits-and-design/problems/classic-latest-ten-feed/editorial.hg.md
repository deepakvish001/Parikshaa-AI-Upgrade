## Samasya

**Har jhalak par 10 sabse naye dikhne wale notices do.**

```text
Input   Output
3 6     2 1
2 1 2   3
1 2
1 1
1 3
4 1
4 3
```

Student 1, 2 ko follow karta hai, to notices 1 aur 2 dikhte hain, 3 nahi. Sabse naya pehle: `2 1`.

## Samasya samjho

- Notice numbers time ke saath badhte hain.
- Screen is par nirbhar hai ki jhalak ke waqt kaun follow ho raha hai.
- Apne notices hamesha dikhte hain.

> **Note:** Follow aur unfollow sirf set ko chhoote hain, kisi stored notice ko nahi.

## Hal tak pahuncho

### Example 1: follow karte hi purane notices dikhte hain

Student 5 notices 1 aur 2 post karta hai. Student 4 dekhta hai, kuch nahi. Student 4, 5 ko follow karke phir dekhta hai: ab screen `2 1` hai. Unfollow ke baad phir khaali.

**Kyun ye example?** Isse dikhta hai ki post ke waqt reader ke box me copy karna kaafi nahi.

### Brute force

Ek log rakho aur use peechhe se padho jab tak 10 dikhne wale notices na milein. Jiske dost kabhi post nahi karte, uske liye har baar poora log padhna padta hai.

### Optimal

Har student ke notices pehle se sorted hain, kyunki numbers sirf badhte hain. Screen zyada se zyada 101 aisi lists ka merge hai. Har list ka aakhri notice max-heap me daalo. Sabse bada pop karo, usi list ka usse pehla daalo, aur 10 pop ke baad ruko. Kaam follow kiye students ki ginti par nirbhar hai, kul notices par nahi.

## Code likho

Input padho, `feed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-latest-ten-feed-run]]

Time complexity O(q · (f + 10 log f)), f ≤ 101 lists a look hai aur extra space O(q + n) hai.

Aam galti: follows ko list me rakhna, jisse dobara follow karne par wahi notices do baar dikhte hain.

**Kai sorted lists ke sabse naye thode items chahiye to end se merge karo aur jaldi ruko.**
