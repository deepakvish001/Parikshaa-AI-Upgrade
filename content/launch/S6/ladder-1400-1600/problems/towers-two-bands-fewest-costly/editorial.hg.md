## Samasya

**Takrane wale towers ko alag bands do, aur paid towers kam se kam rakho.**

```text
Input   Output
6 4     2
1 2
1 3
1 4
5 6
```

Tower 1, towers 2, 3 aur 4 se takrata hai, isliye sirf tower 1 ke paise dene se wo group ho jata hai. Jode 5 aur 6 ko ek paid tower chahiye.

## Samasya samjho

- Takrane wale jode ke towers alag bands par hone chahiye.
- Jo towers jodon se jude nahi hain, unka faisla alag alag ho sakta hai.
- Bina jode wala tower free rehta hai.

> **Note:** Agar teen towers aapas me takrate hain to baaki theek ho tab bhi jawab `-1` hai.

## Hal tak pahuncho

### Example 1: ek path aur ek akela tower

5 towers lo jinke jode 1-2, 2-3, 3-4 hain. 1 ko ek band do, 2 ko doosra, 3 ko pehla aur 4 ko doosra. Dono colours me 2 towers hain, to ye group 2 ke paise deta hai. Tower 5 ka koi jode nahi, wo kuch nahi deta. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki akela tower apna alag group hai jiski chhoti side zero hai.

### Brute force

Paid towers chunne ke saare tareeke aazmao aur har jode check karo. 60000 towers par tareeke bahut zyada ho jate hain.

### Optimal

Jude group me ek tower ka band baaki sabka band tay kar deta hai, kyunki padosi hamesha ulte hote hain. Isliye group ki theek do valid colourings hain, jisme colours adla badli hote hain, ya ek bhi nahi. Group ko queue se chalo aur har naye tower ko ulta band do. Padosi ka band same mile to -1 lautao. Warna dono ginti me se chhoti jodo. Groups independent hain, isliye in minimum ka sum best total hai.

## Code likho

Input padho, `costlyTowers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:towers-two-bands-fewest-costly-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: hamesha us colour ke paise dena jo start tower ko nahi mila. Start tower badi side par bhi ho sakta hai.

**Har component ulta ho sakta hai, isliye uski chhoti side lo.**
