## Samasya

**Har line dekhe bina kai lines ke fronts mein se sabse chhota roll kaise chunte ho?**

```text
Input    Output
2 7      12 2
1 1 30   30 1
1 1 5    5 1
1 2 12   -1 -1
2
2
2
2
```

Roll 5, 30 ke peeche lagta hai, to pehle sirf 30 aur 12 candidates hain. 12 serve hota hai, phir 30, aur ab jaakar 5 ja sakta hai. Aakhri serve ko kuch nahi milta.

## Samasya samjho

- Line joining ka order rakhti hai.
- Har line ka sirf ek student candidate hai.
- Line khali hokar phir bhar sakti hai.

> **Note:** rolls alag hain, to pair `{roll, line}` roll par kabhi tie nahi karta.

## Hal tak pahuncho

### Example 1: peeche chhupa chhota number

Line 1 mein 40 phir 2 hain, line 2 mein 15. Candidates 40 aur 15 hain, to 15 serve hota hai. Line 2 khali hai aur naya candidate nahi deti. Phir 40 serve hota hai, aur tab uski line mein 2 aage aata hai.

**Kyun ye example?** saare students wala heap pehle 2 serve karta, jo rules mein mana hai.

### Brute force

Har serve par saari `k` lines ka front dekho. 60000 lines aur lagbhag 30000 serves mein ye hazaar million se bhi kaafi zyada dekhna hai.

### Optimal

`vector` mein har line ke liye ek `queue<int>` rakho, aur pairs `{roll, line}` ka min heap jo `greater<pair<int, int>>` se banta hai. Heap mein sirf fronts hote hain. Join heap mein tabhi daalta hai jab line khali thi, warna front badla hi nahi. Serve top leta hai, us line se pop karta hai, aur line mein koi bacha ho to naya front daalta hai. Har operation logarithm ka hai.

## Code likho

Ek `MessHall` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((k + q) log k) hai aur extra space O(k + q) hai.

Aam galti: har aane wale student ko heap mein daal dena, jisse lines ka queue hona bhool jaate ho.

**Heap queues ke beech chunta hai; har queue apna order khud rakhti hai.**
