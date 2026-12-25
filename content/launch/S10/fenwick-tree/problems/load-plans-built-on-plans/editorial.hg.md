## Samasya

**Kisi bhi plan me loads ke range totals do.**

```text
Input   Output
3 3 4   12 15 16 11
5 2 4
0 1 9
1 3 1
0 2 7
2 1 3
1 1 3
3 1 3
0 1 3
```

Plan 1 ghar 1 ko 9 karta hai, plan 2 usme ghar 3 ko bhi 1 karta hai, aur plan 3 plan 0 se bana hai. To chaar jawab 12, 15, 16 aur 11 hain.

## Samasya samjho

- Plan `k` apne parent `p` se sirf ek ghar me alag hai.
- Parent ka number hamesha chhota hota hai.
- Sawaal kisi bhi plan ke ho sakte hain, aur sab plans ke baad aate hain.

> **Note:** Plan number me pichhle plan se bana ho, ye zaroori nahi. Wo bahut purane plan se aa sakta hai.

## Hal tak pahuncho

### Example 1: ek chhoti branch

Loads 4 aur 4 se shuru karo. Plan 1 ghar 1 ko 1 karta hai. Plan 2, plan 1 se banta hai aur ghar 2 ko 1 karta hai. Plan 3 bhi plan 1 se banta hai aur ghar 1 ko 9 karta hai. Plan 3 hai 9 aur 4, na ki 9 aur 1.

**Kyun ye example?** Isse dikhta hai ki sibling ka change bachna nahi chahiye.

### Brute force

Har sawaal ke liye loads copy karo aur plan 0 se `v` tak ke changes dobara lagao. Lambi chain me ye karib 400 million steps ho jate hain.

### Optimal

`p` se `k` tak edge banao: plans 0 se shuru hone wala tree hain. Ek array aur ek Fenwick tree ke saath us par depth first chalo. Plan `k` me ghuste waqt ghar `h` ka purana load yaad rakho, `x` set karo aur tree update karo. `k` ke sawaalon ka jawab do prefix sums se do. `k` ke saare children ho jane par purana load wapas rakho. Apna stack use karo, kyunki tree 20000 gehra ho sakta hai.

## Code likho

Input padho, `planTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:load-plans-built-on-plans-run]]

Time complexity O(n + (m + q) log n) hai aur extra space O(n + m + q) hai.

Aam galti: change se theek pehle wale load ki jagah plan 0 ka load wapas rakh dena.

**Jab saare versions pehle se pata hon, to unke tree par chalo aur wapas aate waqt undo karo.**
