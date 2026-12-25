## Samasya

**List ka beech wala node kaunsa hai, jab even length ka faisla do beech wale coaches ke logon se hota hai?**

```text
Input   Output
2       3 2 12 70
3       1 1 9 0
11 40
12 70
13 20
1
9 0
```

Pehli train mein teen coaches hain, to jagah 2 chuni jaati hai. Doosri train mein ek coach hai, to wahi chuna jaata hai.

## Samasya samjho

- List mein index nahi hota, kisi jagah tak sirf `next` se pahunchte hain.
- List ke node ka pointer return karna hai, uski copy nahi.

> **Note:** doosre beech wale par tabhi jao jab usme sach mein zyada log hon.

## Hal tak pahuncho

### Example 1: even train

Chhe coaches lo jinme 4, 8, 2, 6, 1 aur 3 log hain. Ginti 6 hai, to pehli beech wali jagah `(6 + 1) / 2 = 3` hai. Head se do links chalne par 2 log wala coach milta hai. Uske `next` mein 6 log hain, jo zyada hai, to jagah 4 wala coach chuna jaata hai.

**Kyun ye example?** yahan doosra beech wala jeetta hai, jo hamesha pehla lene se chhoot jaata.

### Brute force

Har node ka pointer array mein rakho, phir index se chuno. Chalta hai, par train jitna lamba array chahiye.

### Optimal

Ek baar chalkar coaches gino. Ginti zero ho to `NULL` return karo. Warna dobara chalkar jagah `(n + 1) / 2` tak jao: odd `n` mein yahi akela beech hai aur even `n` mein aage wala. Even case mein `next` hamesha hota hai, isliye dono compare karo aur peeche wale mein zyada log hon to aage badho. Har walk har coach ko zyada se zyada ek baar chhoota hai.

## Code likho

Input padho, `pantry_coach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: odd train ke liye bhi `p->next->people` padhna, jahan aakhri coach ka `next` hota hi nahi.

**List index nahi deti, isliye pehle gino aur phir chahi jagah tak chalo.**
