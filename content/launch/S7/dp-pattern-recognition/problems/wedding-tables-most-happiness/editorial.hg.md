## Samasya

**Mehmaanon ko s tak ke tables me aise baanto ki tables ke andar likings ka jod sabse bada ho.**

```text
Input    Output
3 2      6
0 4 6
4 0 -3
6 -3 0
```

s = 2 me sirf ek jodi saath baith sakti hai, aur 6 wali jodi best hai.

## Samasya samjho

- Sirf ek hi table wale mehmaan gine jaate hain.
- Table par ek mehmaan bhi ho sakta hai.
- Liking negative bhi ho sakti hai.

> **Note:** 14 tak mehmaan hon to mehmaanon ka har set gina ja sakta hai.

## Hal tak pahuncho

### Example 1: sabse achhi jodi ek jaal hai

s = 2 me mehmaan 1 aur 2 se 9, 1 aur 3 se 7, aur 2 aur 4 se 7 milte hain. 9 lene par baaki 0 bachta hai, par do saat milkar 14 dete hain.

**Kyun ye example?** Isse dikhta hai ki sabse achhi jodi pehle jodna safe nahi.

### Brute force

Har seating banao. 14 mehmaanon ke liye karib 190 million hain.

### Optimal

Pehle har set ko ek table maankar khushi nikaalo. Phir `best[mask]` ko `mask` ke mehmaanon ka sabse zyada maano. Mask ka sabse chhota mehmaan kisi na kisi table par hai. Har subset try karo jisme wo ho aur `s` se zyada log na hon, aur bache hue ka best jodo. Mask aur subset ke saare jode karib 3^14 hain.

## Code likho

Input padho, `happiestSeating` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wedding-tables-most-happiness-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: ek mehmaan tay kiye bina har subset try karna. Wahi seating kai baar ban jaati hai.

**Chhote set ko groups me baantna ho to sabse chhota item pehle rakho.**
