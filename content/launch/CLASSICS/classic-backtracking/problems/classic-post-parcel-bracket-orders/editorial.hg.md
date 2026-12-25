## Samasya

**n pairs ki har balanced string print karo jiski depth kabhi d se upar na jaaye, dictionary order me.**

```text
Input   Output
3 2     (()())
        (())()
        ()(())
        ()()()
```

3 pairs ki paanch balanced strings me sirf `((()))` ko teen khule dabbe chahiye, to `d = 2` par chaar bachti hain.

## Samasya samjho

- Record me `n` opening aur `n` closing brackets hote hain.
- Kisi bhi point par closing wale opening se zyada nahi hote.
- Abhi khule dabbe opened minus closed hain, aur ye `d` se upar nahi ja sakta.

> **Note:** Input ka vaada hai ki records zyada se zyada 20000 hain, par is length ki saari bracket strings billion tak ho sakti hain.

## Hal tak pahuncho

### Example 1: do dabbe, koi limit nahi

n = 2 aur d = 2 ke liye: `(` likho. Phir `(` se `((` banta hai, aur ab sirf `))` aa sakta hai. Pehle `(` par wapas aao, `)` likho: ab sirf `(` phir `)` mumkin hai. Records `(())` aur `()()` hain.

**Kyun ye example?** Isse dono choices dikhti hain aur wo moments bhi jahan sirf ek character allowed hai.

### Brute force

2n brackets ki saari strings banao aur har ek check karo. n = 15 par ye karib ek billion strings hain, jabki chahiye sirf 16384.

### Optimal

Khole aur band dabbon ki ginti rakho. `(` tab likho jab `opened < n` aur `opened - closed < d`. `)` tab jab `closed < opened`. Aise prefix se string hamesha poori ho sakti hai, to koi mehnat bekaar nahi jaati. Pehle `(` try karne se dictionary order milta hai.

## Code likho

Input padho, `bracketOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-parcel-bracket-or-run]]

Time complexity O(n · answers) hai aur extra space O(n), not counting the output hai.

Aam galti: sab kuch banake end me filter karna, galat kadam lena hi band karne ke bajaye.

**Neeche jaane se pehle kaato, neeche pahunch kar nahi.**
