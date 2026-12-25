## Samasya

**Har request par machine ka tay niyam chalao, aur uska stock sahi rakho.**

```text
Input       Output
3 5         1 1 1
10 50 200   3 1 0
in 5 2 1    -1
out 260     1 0 0
out 80
out 30
out 10
```

Machine ke paas 5, 2 aur 1 notes hain. Wo 260 aur 80 deti hai. 30 ke liye sirf ek 10 bacha hai, to -1 print hota hai aur wo note rehta hai, jo aakhri request chukaata hai.

## Samasya samjho

- `in` notes jodta hai aur kuch print nahi karta.
- `out` ek line print karta hai: `m` counts, ya `-1`.
- Mana hui request har count ko waisa hi chhodti hai.

> **Note:** Niyam greedy hai aur peeche nahi jaata, isliye doosra mix chalne par bhi mana ho sakta hai.

## Hal tak pahuncho

### Example 1: pehle mana, phir payment

Values 30 aur 40 lo, 30 ke 3 aur 40 ke 2 notes. 90 ke liye machine do 40 leti hai, 10 bachta hai, to mana. 100 ke liye do 40 leti hai, 20 bachta hai, phir mana. 110 ke liye do 40 aur ek 30, baaki 0, to payment.

**Kyun ye example?** Isse dikhta hai ki 90 mana hota hai, halaanki 30 ke teen notes use bana dete.

### Brute force

Stock ki copy se ek-ek note do. Chhote notes me arabon ka amount ek request me arabon steps leta hai.

### Optimal

Ek value ke liye notes ki ginti do numbers me se chhoti hai: paas ke notes, aur baaki amount divided by value. Isliye ek request ko sirf m steps chahiye. Ye numbers nayi list me rakho aur baaki ghatate jao. Aakhir me baaki 0 ho to list stock se ghatao aur print karo. Warna list chhodo aur -1 print karo.

## Code likho

Input padho, `withdraw` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cash-machine-note-payo-run]]

Time complexity O(m) per request hai aur extra space O(m) hai.

Aam galti: pehle loop me hi stock ghata dena. Request mana ho to wo notes ja chuke hote hain.

**Pehle poora badlaav socho, aur tabhi lagao jab wo poora ho.**
