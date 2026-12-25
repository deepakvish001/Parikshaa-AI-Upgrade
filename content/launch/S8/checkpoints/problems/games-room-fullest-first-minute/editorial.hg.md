## Samasya

**Ek saath andar students ki sabse badi ginti aur wo pehla minute batao jab aisa hota hai.**

```text
Input   Output
3       2 2
1 5
2 6
5 8
```

Doosra student minute 2 par aata hai jab pehla andar hai. Teesra minute 5 par aata hai, theek jab pehla jaata hai. To sabse badi ginti 2 hai, pehli baar minute 2 par.

## Samasya samjho

- Visit `in` se `out` se theek pehle tak ke minutes cover karta hai.
- Pehla output students ki ginti hai, doosra minute.
- Visits kisi bhi kram me ho sakte hain.

> **Note:** Ginti sirf kisi ke aane par badhti hai, to jawab ka minute hamesha koi entry minute hi hota hai.

## Hal tak pahuncho

### Example 1: darwaze par adla badli

Visits 3 se 7 aur 7 se 9 lo, aur teesra 4 se 8. Minute 3 par ek andar, minute 4 par do, minute 7 par ek jaata hai aur ek aata hai, to phir bhi do. Jawab 2, minute 4 par.

**Kyun ye example?** Ye check karta hai ki minute 7 par jaana aur aana teen nahi banata.

### Brute force

Har entry minute ke liye gino ki kitne visits use cover karte hain. 50000 ya zyada visits par ye billions checks hain.

### Optimal

Har visit ko do events banao. Minute se sort karo, aur minute barabar ho to -1 wale pehle, taaki jaane wala agle ke jodne se pehle ghate. Events par chalte hue ginti rakho, aur ginti aur minute tabhi yaad karo jab ginti best se strictly badi ho.

## Code likho

Input padho, `fullest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:games-room-fullest-first-minut-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same minute par jaane wale ko ghatane se pehle aane wale ko jodna.

**Jin moments par ginti badalti hai unhe sort karo aur sweep karo.**
