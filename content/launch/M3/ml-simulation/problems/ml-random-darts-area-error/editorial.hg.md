## Samasya

**Random jagahon ki height se curve ke neeche ka area andazo, aur batao ki aisa andaza aam taur par kitna galat hota hai.**

```text
Input             Output
1                 14.500000000 1.936491673
4 1 3
2 3 0 0
0 0.5 0.25 0.75
```

Chaar heights ka average 7.25 hai aur width 2, isliye 14.5. Asli area 16 hai, yaani andaza 1.5 se galat hai, jo 1.94 ke error se mel khata hai.

## Samasya samjho

- `u` mein 0 se 1 tak ke numbers hain; jagah `a` se `b` tak honi chahiye.
- `f` poora array leta hai, isliye ek call kaafi hai.
- Error area ka hai, average height ka nahi.

> **Note:** Error `n` ke root ke saath ghatta hai: chaar guna random numbers use sirf aadha karte hain. Ye khud bhi ek andaza hai, unhi thodi heights se bana.

## Hal tak pahuncho

### Example 1: ek dhalaan

$f(x) = 2x$ lo, 3 se 7 tak, aur `u` = 0.25, 0.75. Jagah 4 aur 6 hain, heights 8 aur 12, average 10, area 40. Squares ka jod 8 hai, isliye spread 8 ka root hai, lagbhag 2.83. Error 4 guna 2.83, 2 ke root se divide, theek 8.

**Kyun ye example?** Map 0 se nahi, 3 se shuru hota hai, isliye shuruaat bhoolne par galti turant dikhti hai.

### Brute force

Ek loop heights padh kar jodta hai, doosra doori ke squares jodta hai. Ye sahi hai, bas NumPy se dheema.

### Optimal

Average height aur usi width wale box ka area average mein wahi hai jo hume chahiye, kyunki har jagah barabar chance wali hai. Isliye jagah `a + (b - a) * u` se nikaalo, `f` ek baar chalao aur mean ko width se guna karo. `n` heights ke mean ka spread $s / \sqrt{n}$ hota hai. Width se guna karne par wo bhi phailta hai.

## Code likho

Input padho, `guess_area` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `std()` ko jaisa hai waisa chalana. Wo `n` se divide karta hai; yahan ke formula ko `ddof=1` chahiye, aur kam points par farq bada hota hai.

**Random numbers se mila andaza aadha jawab hai; uska error doosra aadha hai.**
