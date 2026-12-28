## Samasya

**Naksha par rakhi films ke liye, chahi gayi perplexity se har film ki width nikaalo, phir wo gradient jo batata hai ki naksha kahan galat hai.**

```text
Input     Output
1         0.095116
3 1 1.5   1.485360 0.003774 0.109801
0         0.909593 0.043234 -0.094017
1         1.174280 -0.047009 -0.015784
3
0 0
1 0
0 2
```

Har film ke paas sirf do doosri films hain, aur 1.5 padosi matlab ek saaf pasand aur ek kamzor.

## Samasya samjho

- `X` data hai aur kabhi nahi khisakta; `Y` wo naksha hai jiska gradient chahiye.
- Table `P` symmetric hai aur uski saari entries ka sum 1 hai, `Q` ka bhi.
- Gradient chadhai ki taraf ishaara karta hai. Film ko uske ulte khiskaate hain.

> **Note:** P bada ho Q se, to jodi naksha par zyada door hai aur kheenchti hai; Q bada ho to dhakelti hai.

## Hal tak pahuncho

### Example 1: do barabar padosi aur ek door wala

Ek film ki squared distances 1, 1 aur 9 hain. Bahut chhoti width par hisse 1/2, 1/2, 0 hain: entropy 1, perplexity 2. Bahut badi width par sab 1/3 hain: perplexity 3. Chahiye 2.5, jo beech mein hai, aur gap aadha karte karte width mil jaati hai.

**Kyun ye example?** Isme search ke dono sire dikhte hain, aur ye bhi ki yahan 2 se kam maango to jawab hi nahi hai.

### Brute force

Har film ko alag, seedhe loops mein dhoondho. 300 films aur 100 rounds par ye 9 million exponentials hain, Python mein dheema.

### Optimal

Neeche aur upar ke siron ke arrays rakho aur saari rows ko ek saath bisect karo, par pehle row ki sabse chhoti distance ghata do. Phir `F = (P - Q) * W` lo. F guna jagahon ke gap ka j par sum do hisson mein tootta hai: F ka row sum guna film ki apni jagah, minus `F @ Y`.

## Code likho

Input padho, `pull_and_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 * (d + rounds)) hai aur extra space O(n^2) hai.

Aam galti: Gradient mein factor w bhool jaana. Ye 1 / (1 + squared distance) ki slope se aata hai aur door ki films ko phenke jaane se bachata hai.

**Har point ki apni width ghani aur khaali jagah ko ek hi bhasha deti hai: padosiyon ki ginti.**
