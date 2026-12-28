## Samasya

**Har moment ke liye kam se kam purane messages modo, taaki prompt budget mein aaye aur kisi tool result ka call na khoye.**

```text
Input               Output
1                   1 0 50
6 3 100 5 10        2 8 98
20 30 10 60 20 10   4 15 65
-1 -1 -1 2 -1 -1
2 4 6
```

Moment 6 par cut 2 bahut lamba hai aur cut 3 call ko result se alag karta hai, isliye cut 4 hai aur prompt 65 tokens ka.

## Samasya samjho

- Cut us pehle message ka number hai jo poora rehta hai.
- Summary bhi usi budget ke tokens leti hai.
- Kuch na muda ho to summary nahi hoti, uska head bhi nahi.

> **Note:** Jis chat mein tool result se pehle uska call na ho, use models mana kar dete hain, isliye ye niyam sirf safai ke liye nahi hai.

## Hal tak pahuncho

### Example 1: ek chhoti chat

Tokens 5 (system), 8, 12 aur 6, budget 24, head 1, shrink 4. Poori chat 31 ki hai. Cut 2, 8 tokens ko 1 + 2 = 3 mein modta hai: 5 + 3 + 18 = 26, abhi bhi lamba. Cut 3, 20 ko 1 + 5 = 6 mein modta hai: 5 + 6 + 6 = 17. Jawab 3 hai.

**Kyun ye example?** 8 tokens modne se sirf 5 khaali hote hain, kyunki summary ko bhi jagah chahiye.

### Brute force

Har moment aur har cut ke liye prompt dobara jodo. 20,000 moments aur 20,000 cuts par ye 400 million prompts hain, har ek ka apna loop.

### Optimal

`a` ka call aur `b` par uska result `a + 1` se `b` tak ke cuts rokte hain; dono siron par 1 jodo aur 1 ghatao, running sum sabko mark kar deta hai. Running total se prompt ek moment ka hissa aur ek cut ka hissa hai. Muda hua message summary mein zyada se zyada apna hi size jodta hai, isliye cut ka hissa daayein kabhi nahi badhta, aur `np.searchsorted` sab moments ke liye pehla fit cut ek saath dhoondhta hai. Cut 1 ki summary nahi hoti, use alag dekho.

## Code likho

Input padho, `remember` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: Cut aise chunna jaise summary muft ho. Tab prompt summary ke size jitna budget se bahar chala jaata hai.

**Purani baatein mud sakti hain, par result aur uska call saath chalte hain.**
