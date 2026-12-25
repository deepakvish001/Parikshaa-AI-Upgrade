## Samasya

**Wo starts nikalo jahan word tape se zyada se zyada do jagah alag hai, aur wo jagahein batao.**

```text
Input      Output
8 4        4
..-.?-..   1 2 2 3
.-..       2 0
           4 1 3
           5 0
```

Start 1 jagah 2 aur 3 par alag hai, start 4 sirf jagah 3 par, aur start 2 aur 5 kahin nahi. Start 3 par teen hain.

## Samasya samjho

- Kisi bhi taraf ka `?` sabse mel khaata hai.
- `s` tape ki jagah ginta hai, aur slip jagahein word ke andar ginti hain.
- Teen ya zyada slips wale start print nahi hote.

> **Note:** Dono taraf mite nishaan hon to kam mismatch wali hashing aur jump tricks kaam nahi karti.

## Hal tak pahuncho

### Example 1: do jagahein wapas nikalna

Maan lo kisi start ki slips jagah 2 aur 7 par hain, 0 se ginkar. Unka jod 9 aur squares ka jod 53 hai. To 2 · 53 − 9² = 25, yaani dono jagahon me 5 ka farq hai. Wo (9 − 5)/2 = 2 aur (9 + 5)/2 = 7 hain.

**Kyun ye example?** Isse dikhta hai ki do anjaan jagahein do seedhe totals se wapas mil jaati hain.

### Brute force

Har start par nishaan dar nishaan milao. Jab lagbhag sab mil raha ho, ye lagbhag 900 million steps hai.

### Optimal

Slip ka matlab dash ke neeche dot, ya dot ke neeche dash. Word ulta karke har case ka ek convolution saare starts ki ginti de deta hai. Yahi word par weight j ke saath, aur phir j² ke saath dohrao. Chhe convolutions se ginti k, jagahon ka jod aur squares ka jod mil jaata hai. k = 1 par jod hi jagah hai. k = 2 par upar wala formula lagao. Squares ka jod modulus paar kar sakta hai, par (j2 − j1)², 30000² se chhota hai, jo modulus se chhota hai. Isliye expression ko modulo 998244353 lo aur phir square root.

## Code likho

Input padho, `nearMatches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:torn-telegram-two-wrong-marks-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: square root se pehle remainder ko negative chhod dena, ya jod ka square 32 bits me lena.

**Weight wali ginti mujrim ka naam bata deti hai: jitni anjaan jagahein, utne totals.**
