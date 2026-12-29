## Samasya

**Ek object pehle istemal par theek ek baar banao, aur tests ko naye sire se shuru karne do, bina purana pakde hue ko nuksaan ke.**

```text
Input         Output
7             no
disk tea 10   0
made          10
reads         0
ask tea       1
ask milk      yes
reads
made
```

Pehle `ask` se pehle kuch banta ya padha nahi jaata. Phir ek book disk ki ek read se dono sawaalon ka jawab deti hai.

## Samasya samjho

- "Book hai kya?" ka jawab static field deta hai, book ka content kabhi nahi.
- Padhna constructor ka kaam hai, isliye book hamesha poori hoti hai, aur ek book matlab ek read.
- `readAll()` ka map disk ka hai. Book ko copy chahiye.

> **Note:** "Lazy" matlab: jab tak kisi ko zaroorat nahi, tab tak nahi.

## Hal tak pahuncho

### Example 1: juice stall ka price board

Disk par `mango 40` hai. Pehli baar maangne par board banta hai. Koi use pakde rakhta hai aur mango 45 kar deta hai. Reset ke baad disk par 50 aata hai. Naya ask 50 padhta hai, pakda hua board ab bhi 45 kehta hai, aur disk do baar padhi gayi.

**Kyun ye example?** Purani book, nayi book aur disk ke teen alag rate hain, isliye koi bhi gadbad dikh jaati hai.

### Brute force

Program shuru hote hi object bana lo. Aasaan hai, par koi na poochhe tab bhi disk ka kharcha hota hai, aur saare tests ek object baantte hain: har test ko pichhle ke badlaav milte hain.

### Optimal

Ek static field jo khaali ho sakta hai, bas yahi poora tareeka hai. `getInstance()` khaali hone par use bharta hai, `isMade()` use dekhta hai, `resetForTests()` use khaali karta hai. Reset sirf field ko chhoota hai, isliye purana object apne pakadne walon ke liye zinda rehta hai.

```text
  RateBook                              Disk (given)
  - one: RateBook or nothing (static)   - rates
  - rates: a copy of its own            + readAll()
  + getInstance()  (static)                 ^
  + isMade()       (static)                 |
  + resetForTests() (static)                |
  + rate(item), change(item, rate)          |
  - constructor ---- reads once ------------+

  after a reset:   one ---> nothing
  who kept it  --> old RateBook (still works)
```

## Code likho

Ek `RateBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a question, O(r) when a book is made hai aur extra space O(r) for a book hai.

Aam galti: Reset se zyada kaam karwana: usi object ko phir bharna, ya agla turant bana dena. Pehla kisi ke haath ki book badal deta hai, doosra wo disk padhta hai jo kisi ne maangi nahi.

**Object ko bhoolna aur object ko badalna ek baat nahi.**
