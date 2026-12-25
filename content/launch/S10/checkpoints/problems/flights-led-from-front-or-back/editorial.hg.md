## Samasya

**Gino ki line ko kitne tareekon se kaatein ki har flight ki sabse badi value aage ya peeche ho.**

```text
Input   Output
3       4
2 1 3
```

2, 1, 3 ke chaaron cut sets me saari flights allowed hain, to jawab 4 hai.

## Samasya samjho

- Barabar hours chalte hain: end ko bas baaki sab se kam nahi hona chahiye.
- Ek cadet wali flight dono ends se gini ja sakti hai par hai ek hi flight.
- Count modulo `10^9 + 7` me liya jaata hai.

> **Note:** Sirf aakhri flight ke baare me socho; uske pehle ka sab usi tarah ka chhota problem hai.

## Hal tak pahuncho

### Example 1: beech me bahut lambi value

2, 4, 3 lo. ways(r) pehli r cadets ka jawab hai, aur ways(0) = 1. ways(1) = 1. Do cadets me dono starts chalte hain, to ways(2) = 2. Teen me flight 2, 4, 3 fail hai kyunki 4 beech me hai. Flight 4, 3 aage se chalti hai, aur 3 akeli bhi. To ways(3) = ways(1) + ways(2) = 3.

**Kyun ye example?** Isse dikhta hai ki ek start mana ho sakta hai jabki baad wala start theek ho.

### Brute force

Saare 2^(n-1) cut sets try karke har flight check karo. Har start try karne wala simple DP bhi karib 3 billion steps leta hai.

### Optimal

ways(r), allowed starts l par ways(l - 1) jodta hai. Front leaders wo starts hain jinke aage r tak koi badi value nahi: ek stack jo sirf chhoti values khota hai, running sum ke saath. Back leaders a[r] se badi aakhri value ke baad ke saare starts hain: prefix sum, jo isi stack me binary search se milta hai. Start dono tabhi ho sakta hai jab uski value a[r] ke barabar ho; wo stack ke top par hote hain, to unka running sum rakho aur ek baar ghatao.

## Code likho

Input padho, `countSplits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flights-led-from-front-or-back-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dono ends par sabse badi wali flight do baar ginna, ya barabar values ko stack se nikaalna.

**Either-or condition ko do sets me todo jinhe maintain kar sako, aur overlap ghatao.**
