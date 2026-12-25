## Samasya

**Saare ballots ke baad dishes ko rank karo, tie me wo dish upar jisne apne numbers pehle paaye.**

```text
Input   Output
3 3     3 2 1
5 1 1
6 1 3
5 1 2
```

Student 5 ballot 3 par first place dish 1 se dish 2 par le jaata hai. Dish 3 ke paas first place ballot 2 se hai, to wo dish 2 se aage hai.

## Samasya samjho

- Har student ka sirf latest ballot zinda hai.
- Places ek ke baad ek milaate hain, unhe points me kabhi nahi badalte.
- Dish ka time tabhi badalta hai jab uske teen numbers me se koi badle.

> **Note:** Ek ballot zyada se zyada 6 dishes chhoota hai, to har step chhota hai.

## Hal tak pahuncho

### Example 1: ek vote jo jaata hai aur wapas aata hai

Student 1 dish 2 ko vote karta hai, phir dish 3 ko, phir dobara dish 2 ko. Dish 2 ke paas ek first place hai jo ballot 3 par mila, ballot 1 par nahi, kyunki beech me wo zero ho gayi thi. Dish 3 ballot 3 se zero par hai. Dish 1 shuru se zero par, to order 2, 1, 3 hai.

**Kyun ye example?** Isse dikhta hai ki time abhi wale numbers ka hai, aur purane number par lautna bhi badlaav hai.

### Brute force

Har ballot ke baad poori table dobara gino. 20000 ballots par ye karodon steps hain.

### Optimal

Har student ka current ballot map me rakho. Naye ballot par purani aur nayi pasand wali dishes ke triple save karo, purana ghatao, naya jodo, aur jiska triple alag ho uska time set karo. Aakhir me teen counts, phir time, phir number se sort karo.

## Code likho

Input padho, `rankDishes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-poll-latest-ballot-ran-run]]

Time complexity O(n + m log m) hai aur extra space O(n + m) hai.

Aam galti: purana ballot hatate waqt hi time badal dena, jisse wahi jagah khokar wapas paane wali dish badli hui lagti hai.

**Pehle poora badlaav lagao, phir poochho sach me kya badla.**
