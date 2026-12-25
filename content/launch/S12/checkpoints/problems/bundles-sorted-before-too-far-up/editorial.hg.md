## Samasya

**Zyada se zyada letters sort karo jab har letter sirf kuch steps upar chadh sakta hai.**

```text
Input     Output
3         7
0 0 4 0
1 3 1 1
1 5 2 1
```

Office 2 aur 3 khud 1 aur 2 letters sort karte hain. Paanch letters bachte hain jo office 1 tak chadh sakte hain, jiske paas 4 ki jagah hai. To 3 + 4 = 7.

## Samasya samjho

- `c_i` un saare letters me baatna hai jo neeche ke kisi bhi office se office `i` tak pahunchte hain.
- `k_i` un letters ka hai jo office `i` se shuru hote hain.
- Letters baat sakte hain, aur kuch unsorted reh sakte hain.

> **Note:** Children se parents ki taraf chalo. Parent ka number chhota hai, to `n` se 1 tak jaana kaafi hai.

## Hal tak pahuncho

### Example 1: chain par do groups

Office 3 ke paas 5 letters hain jo ek step chadh sakte hain, aur office 2 ke 5 letters bhi ek step. Har office 2 letters sort karta hai. Office 3 do sort karta hai aur 3 office 2 jaate hain. Office 2 ko chunna hai: wo 3 aur upar nahi ja sakte, uske apne 5 ja sakte hain. Wo dono jagah urgent letters ko deta hai; uske apne 5 abhi office 1 ja sakte hain.

**Kyun ye example?** Yahan serve karne ka kram jawab badal deta hai.

### Brute force

Letter groups se reachable offices tak maximum flow sahi hai par 25000 offices ke liye bahut slow.

### Optimal

Office `u` par har waiting letter `u` use kar sakta hai aur phir upar wahi offices, apni limit tak. To sabse kam reach wale pehle serve karna kabhi bura nahi. Heap me `(sabse upar allowed depth, count)` rakho, sabse gehri limit top par. Serve karne ke baad jinki limit `u` hi hai unhe nikaalo. Chhota heap parent ke heap me milao.

## Code likho

Input padho, `mostSorted` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bundles-sorted-before-too-far-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: jo letters aage nahi chadh sakte unhe hatana bhool jaana.

**Jab sabka upar ka raasta ek ho, to sabse chhote raaste wale ko pehle serve karo.**
