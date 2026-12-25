## Samasya

**Kaunsi bus class kai counters ke ek saath book karne par bhi ek seat do baar nahi bechti?**

```text
Input   Output
5 3     2 1
3 2 2   1 0
3 3 1   yes 4
2 4
```

Paanch seats aur do counters 2 maangte hain: dono fit hote hain, ek seat bachti hai. Phir teen counters 1 maangte hain aur jo pehle andar aaya wahi paata hai. Cancel 5 booked mein se 4 khali karta hai.

## Samasya samjho

- Rush mein program batata hai ki kitne counters safal hue, kaun se nahi, isliye answer is par nahi tikta ki pehle kaun aaya.
- `Gate.pause()` check aur lene ke beech ka waqt lamba karta hai, to lock bhoolne par galti har baar dikhti hai.

> **Note:** aise bug ko race kehte hain: result is par tikta hai ki kaun sa thread kab chalta hai.

## Hal tak pahuncho

### Example 1: do counters aur ek seat

Ek seat khali hai aur do counters use maangte hain. Lock ke bina pehla 1 dekhta hai aur rukta hai; doosra bhi 1 dekhta hai aur rukta hai. Dono seat lete hain, aur bus -1 dikhati hai. `synchronized` ke saath doosra counter pehle ke khatam hone tak bahar rukta hai, phir 0 dekh kar mana karta hai.

**Kyun ye example?** ye sabse chhota case hai jahan threads ka order maayne rakhta hai.

### Brute force

Seat map par lock laga kar seat by seat ginna sahi hai, par 200000 seats aur 60000 requests par arbon steps lagte hain.

### Optimal

Sirf ek number yaad rakho, khali seats. `book`, `cancel` aur `left` ko `synchronized` banao, taaki sab usi ek `Bus` object ka lock use karein. Tab check, printing aur lena ek step ban jaata hai: beech mein koi aur thread nahi ghus sakta. Ab har request constant kaam hai.

## Code likho

Ek `Bus` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: sirf ghatane wali line par lock lagana, ya har call mein naye bane object par lock lagana.

**Poore check-and-act ko ek shared object par lock karo.**
