## Samasya

**Dish counts rakho aur hottest, coldest dish batao; tie me jo haal me aayi.**

```text
Input   Output
9       1
O 5     1
O 8     8
H       2
O 5     8
L       1
C 5     5
H       1
D 5     8
H
```

Pehla tie 8 jeetta hai kyunki wo 1 par baad me aayi. Cancel 5 ko wapas 1 par laata hai, to 5 wahan sabse nayi.

## Samasya samjho

- Count 0 wali dish board par nahi.
- Kisi count par dobara aane se dish wahan nayi ho jaati hai.
- `drop` badi count ek saath hata sakta hai.

> **Note:** Heap har call par log leta aur mari entries rakhta; sawaal constant time maangta hai.

## Hal tak pahuncho

### Example 1: ek cancel ke aas-paas do dishes

Order 2, order 2, order 6. Counts: 2 ki 2, 6 ki 1. Cancel 2: dono 1 par, aur 2 aakhri me aayi, to hottest aur coldest dono 2.

**Kyun ye example?** Ek group gayab hota hai aur dish maujood group me sabse nayi ban kar judti hai.

### Brute force

Har dish ki count aur badlav time rakho aur har sawaal par sab khojo. 30000 dishes aur 30000 sawaal par 90 karod steps.

### Optimal

Khali na hone wale counts ko badhte kram me link karo, sentinel 0 ke saath. Har count apni dishes ki list rakhta hai, nayi end par. Upar jaane par `c + 1` ko `c` ke theek baad daalo; neeche par `c - 1` ko theek pehle; list khali ho to count hatao. Hottest aakhri count ki tail hai, coldest pehle count ki.

## Code likho

Ek `DishBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dish-counter-most-and-least-run]]

Time complexity O(1) for each operation hai aur extra space O(d + q) hai.

Aam galti: neeche wali count galat taraf daalna, ya padosi note karne se pehle purani count hata dena.

**Values ek-ek se badlein to values ko hi linked list me rakho.**
