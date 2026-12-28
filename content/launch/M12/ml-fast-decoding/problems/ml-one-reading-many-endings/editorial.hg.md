## Samasya

**Ek hi lambe passage ke baad har ending ka log chance nikalo.**

```text
Input       Output
1           -0.693147
2 1 1 2 3   -1.386294
0 0         -1.233453
1 1
2 0 1
2 1 1
0
1
0
0
1
1
0 1
```

`0 0` ke baad dono words barabar likely hain, isliye pehle word par hamesha 0.693147 lagta hai. Uske baad ek aur `1` aaye to mean value 1/3 hoti hai aur word 1 thoda zyada likely ho jaata hai.

## Samasya samjho

- Ek position ka output agli position ke word ko parakhta hai.
- Isliye ending ka aakhri word parkha jaata hai par padha nahi jaata.
- Endings ek doosre se alag hain aur unki length alag ho sakti hai.

> **Note:** Score ek jod hai, isliye lambi endings ka score aam taur par chhota hota hai. Kai tests length se bhaag dete hain; yahan nahi.

## Hal tak pahuncho

### Example 1: do chhoti endings

4 words ka passage, 3 aur 2 words ki endings. Sab dobara padhne par 4 + 2 aur 4 + 1 words lagte hain: 11. Passage rakhne par 4, phir 2, phir 1: 7 words.

**Kyun ye example?** Isse dikhta hai ki ending ke aakhri word se pehle ke words hi padhe jaate hain.

### Brute force

Passage aur ending jodo aur model shuru se chalao. 3,000 words ke passage aur 1,500 endings par iska matlab hai 9 million attention scores ke 1,500 tables, jo bahut dheema hai.

### Optimal

Passage ke keys aur values sirf uske words aur positions par depend karte hain, isliye unhe ek baar nikalo. Passage ka aakhri word har pehle word ke chances deta hai. Ending ke liye `n` se shuru positions ke saath uski rows nikalo, uske keys aur values shared ki copy se jodo, aur ending ke baad wale words pehle walon se chhupao. Logarithm mein kaam karo: `exp` se pehle maximum ghatao, aur bane hue softmax ka `log` kabhi mat lo.

## Code likho

Input padho, `score_endings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * (n + L) * h + S * h * V), S = all ending words, L = longest ending hai aur extra space O(L * (n + L) + n * h) hai.

Aam galti: Har ending ke liye positions 0 se shuru karna. Words sahi hain par galat jagah khade hain, isliye saare chances khisak jaate hain.

**Jo ending par depend nahi karta, use ek baar nikalo aur baad mein sirf padho.**
