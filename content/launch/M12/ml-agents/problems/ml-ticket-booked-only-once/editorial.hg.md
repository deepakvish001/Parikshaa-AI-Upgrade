## Samasya

**Booking function ko aise theek karo ki khoye jawab se kabhi doosri seat, jhootha "failed" ya bekaar intezaar na ho.**

```text
Input            Output
1                booked 1 30
4 2 4 10 25      booked 2 0
5 1              failed 0 55
71 asha 0 lnoo   unsure 0 55
72 asha 0 oooo   seats 3
73 ravi 1 dddd
74 ravi 1 ndld
```

Letters `lnoo` ka matlab: book hua par jawab khoya, call khoya, jawab pahuncha. Teesra call ticket 1 laata hai, aur intezaar 10 aur 20 tha.

## Samasya samjho

- Timeout server ke baare mein kuch nahi batata; `down` batata hai ki is call ne kuch book nahi kiya.
- Server call ko sirf key se dobara pehchaanta hai.
- Wahi yaatri aur wahi train wale do orders phir bhi do orders hain.

> **Note:** Toota hua program achhe network par bilkul sahi chalta hai. Aisi galti tabhi dikhti hai jab jawab khote hain.

## Hal tak pahuncho

### Example 1: ek order, do tries

Letters `lo` lo, base 4 ke saath. Pehla call seat le leta hai, desk `timeout` dekhta hai aur 4 rukta hai. Nayi key ke saath doosra call ek aur seat leta hai. Purani key ke saath wo pehla ticket wapas laata hai.

**Kyun ye example?** Ye sabse chhoti kahani hai jisme toota program do seats bechta hai.

### Brute force

Server chalaye bina letters padho: pehla `o` batata hai jawab kab aata hai, aur wahan tak koi bhi `l` ya `o` wo ek seat leta hai. Jaanch ke liye achha hai, par asli desk ye letters kabhi nahi dekhta.

### Optimal

Key ek hi baar, loop se pehle, order number se banao. Pehle ko chhod kar har try ke shuru mein ruko, `min(cap, base * 2 ** (k - 1))` ke hisaab se. Ek flag rakho jo kisi bhi `timeout` par true ho jaaye. Loop ke baad yahi flag `unsure` ko `failed` se alag karta hai.

## Code likho

Input padho, `book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries) for an order hai aur extra space O(1) hai.

Aam galti: Key ko yaatri aur train se banana. Isse double seat theek hoti hai par nayi galti aati hai: doosre order ko pehla ticket mil jaata hai.

**Ek ichchha, ek key, chahe kitni baar poochna pade.**
