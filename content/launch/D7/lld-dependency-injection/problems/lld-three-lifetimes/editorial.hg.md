## Samasya

**Parts aise do ki har ek container ke liye, ek request ke liye ya ek baar maangne ke liye jiye.**

```text
Input                   Output
8                       page#3(user#2(db#1))
put db single 0         page#4(user#2(db#1))
put user request 1 db   close user#2
put page fresh 1 user   done
open r1                 nothing
get r1 page
get r1 page
close r1
get r1 db
```

Page fresh hai, isliye do baar banta hai, 3 aur 4. User request ka hai aur 2 hi rehta hai. r1 close karne par user 2 close hota hai, aur uske baad request kuch nahi deti.

## Samasya samjho

- Maker request se maangta hai, container se nahi. Isliye zaroorat hamesha sahi request mein milti hai.
- Container niyam aur single parts rakhta hai, aur uski saari requests unhi ko dekhti hain.
- Part ko maker ke return karne ke baad likha jaata hai, isliye uski zarooratein list mein usse pehle hain.

> **Note:** Lifetime wiring ka faisla hai. Part ki class ko iska pata nahi hota.

## Hal tak pahuncho

### Example 1: ek request jisme cart aur bill hain

Bill maanga gaya aur use cart chahiye. Pehle cart 1 banta hai, phir bill 2. Close karne par pehle bill 2 aur phir cart 1 close hota hai.

**Kyun ye example?** Bill close hote waqt apna cart istemal kar sakta hai, isliye cart ko sabse baad mein jaana hai.

### Brute force

Har class khud ko static field mein rakhe, ya objects kai methods se guzarte rahein. Phir lifetime poore code mein bikhar jaati hai, aur pata nahi chalta kaun kise close karta hai.

### Optimal

Ek `get` likho. Fresh part par wo turant return karta hai, warna do maps mein se ek mein dekhta hai: container ka ya request ka. Request close hote waqt apne parts par ulta chalti hai.

```text
   Container  ---- openRequest() ---->  Request
   put(name, lifetime, maker)           get(name), close()
      |                                    |
      | keeps                              | keeps, closes
      v                                    v
   makers, single parts                 request parts
                                        (a fresh part: nobody keeps it)
```

## Code likho

Ek `Container` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) for a get that makes m parts hai aur extra space O(n) for the container and for each request hai.

Aam galti: Request parts ko container ke paas rakhna. Akeli request sahi lagti hai; do khuli hon to ek customer ko doosre ka cart dikhta hai.

**Lifetime bas is sawaal ka jawab hai ki object ko kaun rakhta hai.**
