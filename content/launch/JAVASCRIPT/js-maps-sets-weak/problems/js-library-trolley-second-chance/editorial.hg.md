## Samasya

**Kam chaudi trolley se kaunsi books girti hain jab sabse purani pehle jaati hai, par star ek baar bacha leta hai?**

```text
Input     Output
5 7       none
put 1 2   none
put 2 2   yes
star 1    2
put 3 2   -1
read 2    2
read 3    1 3
put 4 5   4
```

Jab book 3 aati hai to aage wali book 1 par star hai, to wo bachti hai aur book 2 girti hai. Tab line 1, 3 hai, aur chaudi book 4 dono ko gira deti hai.

## Samasya samjho

- Books ki width alag hai, isliye ek `put` kai books gira sakta hai.
- `read` aur `put` book ko end mein le jaate hain; `star` nahi.
- `limit` se chaudi book kuch nahi badalti.

> **Note:** star book ko bachate hi hat jaata hai, isliye loop hamesha khatam hota hai.

## Hal tak pahuncho

### Example 1: sab par star

Width 2, books 1 aur 2 width 1 ki, dono par star. Book 3 rakhne par pehle book 1: star hata, end mein. Phir book 2: star hata, end mein. Phir book 1 dobara, ab bina star, aur wo girti hai. Line 2, 3 hai.

**Kyun ye example?** star girne ko taalta hai, rokta nahi.

### Brute force

Array rakho, aage wali pehle. Har code ke liye use dhoondo, beech se nikaalo aur har baar widths dobara jodo. Sahi hai, par har command books ki ginti jitni mehngi hai.

### Optimal

Code se width aur star tak ek `Map` rakho, saath mein used width. Map ka order hi line hai. Book hilana matlab `delete` phir `set`. Aage wali pehli entry hai. Jagah banane se pehle purani copy utha lo, par tabhi jab pata ho ki nayi width trolley mein aati hai.

## Code likho

Ek `Trolley` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) on average hai aur extra space O(n) hai.

Aam galti: purani key par `set` karke samajhna ki wo hil gayi; wo usi jagah rehti hai.

**Map mein kisi cheez ko end mein le jaana ho to pehle delete karo.**
