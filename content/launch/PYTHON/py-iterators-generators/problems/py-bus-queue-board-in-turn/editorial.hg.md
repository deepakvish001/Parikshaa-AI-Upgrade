## Samasya

**Iterator se theek agle `k` names kaise lete ho?**

```text
Input                       Output
5 2                         asha ravi
asha ravi meena john sana   meena
2 1                         john sana
```

Pehli call `asha` aur `ravi` leti hai. Ab iterator `meena` se pehle khada hai, isliye doosri bus ko wahi milti hai. `john` aur `sana` kabhi maange hi nahi jaate, aur wo waiting mein print hote hain.

## Samasya samjho

- Saari buses ek hi iterator use karti hain, isliye ek baar liya gaya naam dobara nahi aata.
- Ant mein bache names bata dete hain ki kisi bus ne zyada to nahi liye.

> **Note:** iterator mein na index hota hai na length.

## Hal tak pahuncho

### Example 1: do chhoti buses

Queue mein `tina`, `uday`, `vani` hain. `iter` ek marker `tina` se pehle rakhta hai. Ek seat wali bus `next` ek baar call karti hai: use `tina` milta hai aur marker aage badhta hai. Agli ek seat wali bus phir `next` call karti hai aur `uday` paati hai. Iterator mein sirf `vani` bachi hai.

**Kyun ye example?** doosri bus ko batana nahi pada ki kahan se shuru karna hai.

### Brute force

Queue ko list mein rakho aur ek counter ki kitne chadh chuke, phir slice karo. Jawab sahi hai, par yahan tumhe sirf iterator milta hai, aur use list banane se sab log usme se nikal jaate hain.

### Optimal

`next(queue)` ek item deta hai aur iterator ko ek aage badhata hai. To theek `k` calls karo, jaise `range(k)` par list comprehension mein. `k = 0` ho to koi call nahi aur list khali. Statement ka vaada hai ki kaafi log khade hain, isliye yahan `next` kabhi khali nahi padta.

## Code likho

Input padho, `board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(k) hai.

Aam galti: `for name in queue` chalana aur list bharne par `break` karna. Check se pehle hi loop agla naam le chuka hota hai, aur wo aadmi kho jaata hai.

**`next` ek item leta hai, na zyada na kam.**
