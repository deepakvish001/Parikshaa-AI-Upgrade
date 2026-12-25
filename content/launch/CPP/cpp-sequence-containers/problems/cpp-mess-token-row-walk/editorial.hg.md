## Samasya

**Jab sirf do iterators mile hon, to vector ke ek hisse ka total aur sabse badi value kaise nikaalte ho?**

```text
Input          Output
4 3            60 50
50 -20 30 -5   -20 -20
1 3            0 none
2 2
3 2
```

Place 1 se 3 par 50, -20 aur 30 hain, isliye total 60 aur highest 50 hai. Akela place 2 dono jagah -20 deta hai. Aakhri hisse mein `first` aur `last` barabar hain, isliye `0 none` print hota hai.

## Samasya samjho

- `first` hisse ke pehle balance par khada hai.
- `last` aakhri balance ke ek kadam baad khada hai, isliye use kabhi nahi padhte.
- `first == last` matlab hissa khali hai.

> **Note:** function ko na poora vector chahiye na koi index.

## Hal tak pahuncho

### Example 1: aisa hissa jahan sab par udhaar hai

Hissa -6, -2, -8 lo. Ye khali nahi hai, isliye `high` shuru mein `*first` yaani -6 hai. Walk -6 jodti hai aur -6 rakhti hai. Phir -2 jodti hai, aur -2 bada hai, to `high` -2 ho jaata hai. Phir -8 judta hai. Ab `it` `last` ke barabar hai aur loop ruk jaata hai. Line `-16 -2` banti hai.

**Kyun ye example?** har value negative hai, isliye 0 se shuru kiya gaya highest galat hota.

### Brute force

Har hisse ke balances ek ek karke dekho, jodo aur sabse bada yaad rakho. Hisse mein zyada se zyada 1000 balance hain aur hisse 1000, yaani lagbhag das lakh steps, jo kaafi tez hai.

### Optimal

Iterator ek element par rakhi ungli jaisa hai. `*it` use padhta hai, `++it` ungli aage badhata hai, aur do iterators `!=` se compare hote hain. Standard hisse ko `[first, last)` maanta hai: shuruaat andar hai aur ant bahar. Isliye khali hissa bas do barabar iterators hai, aur `*first` padhne se pehle ye check karna zaroori hai.

## Code likho

Input padho, `readRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: `high` ko 0 se shuru karna, ya bina dekhe ki hisse mein kuch hai `*first` padh lena.

**Range `first` se shuru hoti hai aur `last` se theek pehle rukti hai.**
