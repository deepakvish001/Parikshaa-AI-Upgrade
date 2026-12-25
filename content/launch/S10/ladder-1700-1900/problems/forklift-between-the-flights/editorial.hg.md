## Samasya

**Pallet moves ka aisa order banao ki aakhri move jaldi se jaldi khatam ho aur koi move block se na takraaye.**

```text
Input   Output
3 2     12
3 4 2
8 10
20 22
```

Minute 8 se pehle wale gap me 4 + 3 = 7 minute aate hain, aur aakhri pallet pehle block ke baad jaata hai.

## Samasya samjho

- Har move poora ek khaali gap ke andar hona chahiye.
- Rukna allowed hai, beech me move rokna nahi.
- Zyada se zyada 16 pallets hain, to state ho chuke pallets ka set ho sakta hai.

> **Note:** Yahan greedy fail hota hai. Gap me sabse lamba pallet pehle daalne se aisa chhed reh sakta hai jise doosre do pallets poora bharte.

## Hal tak pahuncho

### Example 1: ek gap aur chaar pallets

Pallets 5, 4, 3, 3 aur minute 30 tak ke lambe block se pehle 10 ka gap. Longest first wahan 5 aur 4 rakhta hai, 1 minute bekaar jaata hai, aur 3 wale dono pallets minute 36 par khatam hote hain. Block se pehle 4, 3 aur 3 rakhne par poore 10 minute bhar jaate hain, aur 5 wala pallet minute 35 par khatam hota hai.

**Kyun ye example?** Isse dikhta hai ki gap me sabse achha kya rakhna hai ye baad ke liye bache kaam par tika hai.

### Brute force

Saare `n!` orders try karo. 16 pallets ke liye ye karib `2 · 10^13` hai, bahut slow.

### Optimal

`best[set]` wo sabse pehla minute maano jab theek ye pallets ho chuke hon. Jaldi khatam hona kabhi bura nahi, to har set ke liye ek number kaafi hai. `T` par khatam set me pallet `i` jodne ke liye `T` ke baad khatam hone wala pehla gap lo. Agar `max(T, gap start) + t[i]` usme aata hai to wahi naya time hai. Warna `t[i]` ke liye kaafi lamba agla gap lo; `jump[i][gap]` table ise turant deta hai. Jawab poore set ka `best` hai. Kaam karib `16 · 65536` steps plus table hai.

## Code likho

Input padho, `earliestFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forklift-between-the-flights-run]]

Time complexity O(2^n · (n + log m) + n · m) hai aur extra space O(2^n + n · m) hai.

Aam galti: ek hi greedy order try karna kyunki wo chhote examples pass kar deta hai.

**Jab kaam ke set ka ek hi sabse achha khatam time ho, to subsets par DP karo.**
