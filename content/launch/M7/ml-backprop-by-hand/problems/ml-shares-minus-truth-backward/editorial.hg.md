## Samasya

**Scores ke ek batch ka cross-entropy loss nikaalo, aur ye bhi ki har score ke saath loss kaise badalta hai.**

```text
Input          Output
1              500.346574
2 2 mean       -0.250000 0.250000
5.00 5.00      0.500000 -0.500000
1000.00 0.00
0 1
```

Row 2 mein galat class ka hissa lagbhag 1 hai, isliye uska gradient 1 hai aur sahi class ko -1 milta hai. Do rows ka mean dono ko aadha kar deta hai.

## Samasya samjho

- Minus sign kehta hai: ye score badhao to loss girega.
- Ek row ke gradients ka sum hamesha 0 hota hai.
- Loss kitna bhi bada ho, kisi cell ka size 1 se zyada nahi hota.

> **Note:** Loss 1000 ho tab bhi gradient naram rehta hai. Isiliye softmax aur cross-entropy ek saath nikaale jaate hain, ek ke baad ek nahi.

## Hal tak pahuncho

### Example 1: ek row, teen classes

Scores 0, 0 aur 0.6931 ki powers 1, 1 aur 2 hain, isliye hisse 0.25, 0.25 aur 0.5 hain. Sahi class pehli hai. Loss -log 0.25 = 1.386 hai. Gradient -0.75, 0.25, 0.5 hai.

**Kyun ye example?** Powers poore numbers hain, isliye har hissa man mein check ho jaata hai.

### Brute force

Har hissa baaki saare scores ke farq se nikaalo. 30 rows aur 1000 classes par ye 30 million powers hain.

### Optimal

Row ka loss $-s_y + \log \sum_j e^{s_j}$ likho. $s_c$ ke liye log wale hisse ka slope $p_c$ hai, aur pehla hissa sahi class ko -1 deta hai. Isliye gradient hisse hi hain, jinme $y$ par 1 ghata hai. Pehle har row se sabse bada score ghatao: powers 1 ya kam rehti hain aur sum 1 ya zyada. Mean ke liye har cell ko $n$ se bhi divide karo.

## Code likho

Input padho, `loss_and_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: Hisse ka log lena. Jo score sabse upar wale se 1000 neeche ho, uska hissa 0 store hota hai, aur uska log minus infinity hai.

**Har score par dhakka = uske paas jo hissa hai minus jo hona chahiye.**
