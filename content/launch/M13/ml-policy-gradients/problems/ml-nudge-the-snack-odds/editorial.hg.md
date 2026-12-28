## Samasya

**Suggest kiye snacks ke log chance ka points se tola hua mean nikalo, aur ye ki wo screen ke har weight ke saath kaise badalta hai.**

```text
Input     Output
1         -2.07944154
2 2 2     -0.50000000 2.00000000
0 0       0.50000000 -2.00000000
0 0
1 2 0 4
3 0 1 2
```

Saare weights 0 hain to dono chances 0.5 hain. Snack 0 par do khinchav (2, 4) aur (-3, 0) hain, aur unke sum ka aadha (-0.5, 2) hai.

## Samasya samjho

- `theta` ki ek row ek snack ki hai, ek column ek dekhe gaye number ka.
- Ek hi snack log mein kai baar aa sakta hai, aur har baar gina jaata hai.
- Points negative ho sakte hain: tab suggest kiya snack kam likely hota hai.

> **Note:** Gradient ke har column ka sum zero hai. Saare snacks mein ek hi row jodne se koi chance nahi badalta, isliye gradient aisa kabhi nahi maangta.

## Hal tak pahuncho

### Example 1: ek garam dopahar

Do snacks ke scores 1 aur 0, ek dekha gaya number, 2. Chances 0.731 aur 0.269 hain. Snack 1 suggest hua aur 10 points laaya. Har score ka badlaav 10 · (0 - 0.731) = -7.31 aur 10 · (1 - 0.269) = 7.31 hai. Dekhe gaye number se guna karke weights ko -14.62 aur 14.62 milte hain.

**Kyun ye example?** Isse dikhta hai ki jo snack kam likely tha aur achha chala, use bada khinchav milta hai.

### Brute force

Visitor ek ek, snack ek ek, weight ek ek karke chalo. Jawab sahi hai, par 10,000 visitors, 200 snacks aur 8 numbers matlab dheeme Python loops mein 16 million steps.

### Optimal

Log chance ko snack ke score minus sum ke log ki tarah likho. Har score ke liye uska badlaav suggest kiye snack par 1, baaki par 0, minus chance hai. Ek table mein ye numbers points se guna karke bharo; uska transpose guna `seen`, bhaag `n`, poora gradient hai. Pehle har row ka sabse bada score ghatao, taaki `exp` 0 aur 1 ke beech rahe.

## Code likho

Input padho, `nudge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k d) hai aur extra space O(n k) hai.

Aam galti: Pehle chance nikalna aur phir uska log lena. exp(-900) jaisa chance 0 ban jaata hai aur log kho jaata hai. Log ki duniya mein hi ghatao.

**Jo hua minus jiski ummeed thi, guna points: yahi halka dhakka hai.**
