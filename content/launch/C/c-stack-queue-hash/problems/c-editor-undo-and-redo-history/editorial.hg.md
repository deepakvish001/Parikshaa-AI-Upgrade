## Samasya

**Sirf naye `h` changes yaad rakhne hon to edits ko undo aur redo kaise karein?**

```text
Input   Output
3 6     1 a
A a     2 b
A b     ab
U
P
R
P
```

U joda hua `b` hatata hai, aur R use wapas jodta hai.

## Samasya samjho

- Jo change bhula diya gaya wo note mein hamesha rehta hai.
- Redo kiya change phir se sabse naya change ginta hai.

> **Note:** khaali note par `D` change nahi hai, isliye redo list bachi rehti hai.

## Hal tak pahuncho

### Example 1: do ki yaaddasht

`h = 2` lo, `m`, `n` type karo, phir `D`. History mein "add n" aur "cut n" hain; "add m" gaya. U se `n` wapas aata hai, agla U use hatata hai, aur teesra U kuch nahi karta, to `m` rehta hai.

**Kyun ye example?** isse dikhta hai ki sabse purani entry jaati hai aur baaki ulte order mein chalti hain.

### Brute force

History saadhe array mein rakho aur full hone par har entry ek neeche khisakao. Jawab sahi hain, par `h` 100000 ke paas ho to har naya change 100000 entries khisakata hai.

### Optimal

Change ko bas uska type aur ek letter chahiye. Undo ulta lagata hai, redo use dobara. Undo wali taraf sabse purana item jaata hai aur sabse naya aata jaata hai, isliye use `h` size ke circular array mein `start` aur `kept` ke saath rakho. Full hone par likhna sabse purane slot ko dhakta hai aur `start` aage badhta hai. Redo saada stack hai jise naya change khaali karta hai.

## Code likho

Input padho, `undo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(h + q) hai.

Aam galti: redo list ko shared remember step ke andar saaf karna, to pehla redo baaki sab mita deta hai.

**Copies nahi, changes yaad rakho, aur sabse purana ring ko bhoolne do.**
