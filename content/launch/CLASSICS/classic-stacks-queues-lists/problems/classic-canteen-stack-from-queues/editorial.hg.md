## Samasya

**First-in, first-out queue se last-in, first-out stack banao.**

```text
Input    Output
7        9
push 4   9
push 9   no
top      4
pop      yes
empty
pop
empty
```

4 aur 9 push karne ke baad queue 9, 4 rakhi jaati hai, to aage hamesha sabse naya token hota hai.

## Samasya samjho

- Queue sirf apni sabse purani cheez dikhati hai.
- Zyada se zyada 3000 calls, to har call par queue ka ek pass chalega.
- Khali stack -1 deta hai.

> **Note:** Queue ke andar kram tum chun sakte ho, bas sirf chaar operations use karo.

## Hal tak pahuncho

### Example 1: teen tokens

Push 1: queue 1. Push 2: queue 1, 2, ek baar ghumao to 2, 1. Push 3: queue 2, 1, 3, do baar ghumao to 3, 2, 1. Ab pop 3, 2, 1 dete hain.

**Kyun ye example?** Teen values par ek rotation kaafi nahi, isliye dikhta hai ki saari purani values kyun hilti hain.

### Brute force

Peeche push karo, aur har top ya pop par baaki saari values doosri queue me daalo. Har call par ek pass hai, zyada se zyada kuch million moves, to ye bhi accept hota hai.

### Optimal

Mehnat ek baar, push ke waqt karo. `x` jodo, phir `size - 1` baar aage wali nikal kar peeche daalo. Sabse nayi value ab aage hai, to `pop`, `top` aur `empty` ek step ke hain. Saare pushes milkar lagbhag 4.5 million moves lete hain.

## Code likho

Ek `MyStack` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-canteen-stack-from-que-run]]

Time complexity O(n) for push, O(1) for pop, top and empty hai aur extra space O(n) hai.

Aam galti: Top ke liye alag variable rakhna aur pop ke baad use update na karna.

**Ek taraf ko ek pass dena padta hai; padhna zyada ho to push chuno.**
