## Samasya

**Har flip ke baad theek ek khule shutter wale rooms gino.**

```text
Input   Output
4 4     2 2 2 2
1 2
2 3
3 4
2 1
```

Kaam 1 se 3 ek line 1-2-3-4 kholte hain, jiske do siron wale rooms ka ek shutter khula hai. Kaam 4, 1-2 band karta hai. Phir room 1 ka koi nahi, room 2 ka ek aur room 4 ka ek.

## Samasya samjho

- Ek kaam ek shutter flip karta hai, do naamon ka kram matter nahi karta.
- Sirf wahi do rooms badal sakte hain.
- Har kaam ke baad ek jawab print hota hai.

> **Note:** "Kya ye shutter khula hai?" bahut baar poochhna padta hai. Har jodi ke cell wali table turant batati hai.

## Hal tak pahuncho

### Example 1: ek chhoti line jiska beech badalta hai

1-2 kholo, phir 2-3. Pehle ke baad rooms 1 aur 2 ka ek-ek hai: 2. Doosre ke baad room 2 ke do hain, aur rooms 1 aur 3 ka ek: phir bhi 2. Ab 1-2 dobara flip karo. Room 1 ka koi nahi, rooms 2 aur 3 ka ek: 2.

**Kyun ye example?** Isme ek room ginti se nikalta hai aur wapas aata hai.

### Brute force

Khule shutters ek set me rakho aur har kaam ke baad saare rooms dobara gino. 100000 kaam aur 2000 rooms par ye kam se kam 2 * 10^8 steps hain, set alag.

### Optimal

Matrix, har room ki ginti aur `lone` rakho. Kaam par cell padhkar pata karo ki shutter khulega ya band hoga. Dono rooms ke liye: ginti 1 thi to `lone` ghatao; ginti badlo; ab 1 hai to `lone` badhao. Phir `lone` likho.

## Code likho

Input padho, `loneRooms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shutters-that-leave-one-way-ou-run]]

Time complexity O(n^2 + q) hai aur extra space O(n^2) hai.

Aam galti: sirf `[a][b]` mark karna, jisse flip `b a` pehchana nahi jaata.

**Jab sirf do nodes badalte hain, to dobara ginne ke bajaye total unhi do ke liye update karo.**
