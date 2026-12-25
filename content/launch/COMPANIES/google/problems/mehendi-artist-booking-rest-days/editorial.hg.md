## Samasya

**Sabse bade total wale din chuno, jahan streak ki lambai tay karti hai ki uske baad kitna aaram chahiye.**

```text
Input       Output
5           22
6 7 3 2 9
```

Din 1 aur 2 se 13 milte hain aur phir do din, 3 aur 4, mana karne padte hain. Din 5 se 9 judta hai, to total 22.

## Samasya samjho

- `pay[i]` tabhi milta hai jab din `i` liya jaye.
- 3 din ki streak kabhi allowed nahi.
- Akele din ke baad 1 din aaram, aur pair ke baad 2 din.

> **Note:** Offer 0 ka bhi ho sakta hai, aur total 32 bits se bahut bada ho sakta hai, isliye 64-bit number use karo.

## Hal tak pahuncho

### Example 1: ek pair banaam do akele din

Offers 10, 10, 1, 10 lo. Din 1 aur 2 ka pair 20 deta hai, par phir din 3 aur 4 mana karne padte hain. Din 1 aur 2 ke saath din 4 nahi jud sakta. Din 2 aur 4 akele din hain jinke beech ek aaram hai, unse bhi 20 milta hai. Din 1 aur 4 se bhi 20. To jawab 20 hai.

**Kyun ye example?** Isse dikhta hai ki lambi streak ki keemat hai, kyunki pair ke baad din 4 chala jaata hai.

### Brute force

Liye gaye dino ka har set aazmao aur niyam check karo. 2 ki power n sets hain, to sirf bahut chhote input khatam hote hain.

### Optimal

Aage ke liye sirf ye matter karta hai ki aaj ke ant me tum kis haalat me ho. Chaar cases hain: kal lene ke liye free, streak ka pehla din, streak ka doosra din, ya pair ke baad pehla aaram. Pehla din sirf free se aata hai. Doosra din sirf pehle din se. Pehla aaram sirf doosre din se. Free aata hai free se, aise pehle din se jiske baad aaram liya, ya pehle aaram se. Har case ki best kamai rakho aur chaaron ko purani values se update karo.

## Code likho

Input padho, `bestEarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mehendi-artist-booking-rest-da-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: Chaaron numbers ek ke baad ek update karna, jisse usi din nayi value doosre me chali jaye. Ya pair ke baad bhi ek aaram ko kaafi maanna.

**Jab niyam haal ke past par tika ho, to us past ko hi state banao.**
