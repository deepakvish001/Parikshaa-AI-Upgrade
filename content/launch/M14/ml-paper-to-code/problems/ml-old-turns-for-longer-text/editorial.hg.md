## Samasya

**Ghumne wale pairs ki attention layer ko lambe text ke liye nayi speeds aur score factor do, aur outputs nikalo.**

```text
Input               Output
1                   1.57079633
2 2 1 8 16 10 1 2   1.06931472 0.34501067
0 1                 0.00000000
1 0                 0.53951320
1 0
1 0
1 0
0
1
```

Pair apni purani speed ka 27 percent rakhta hai, isliye uski wave 1.57 guna lambi hoti hai jabki text 2 guna lamba hai.

## Samasya samjho

- Ramp chakkaron ki ginti $r_j$ mein linear hai, pair number $j$ mein nahi.
- Speeds ka mel hota hai; wavelength sirf report hoti hai.
- $N \le L$ ho to layer nahi badalti.

> **Note:** Bahut sa released code ramp ko pair number par banata hai aur uske do siron ko round karta hai. Usse yahan ke formula se alag speeds aati hain, isliye section ke hisaab se chalo.

## Hal tak pahuncho

### Example 1: 4 ka stretch

Maan lo pair ki speed 1 aur $\gamma = 0.5$ hai. Nayi speed 0.5 / 4 + 0.5 = 0.625 hai, isliye wave 1.6 guna lambi hai. Wavelengths ko milate to 2.5 aata.

**Kyun ye example?** Dono jawab kaafi door hain, isliye turant dikhta hai ki kis cheez ka mel liya gaya.

### Brute force

Tokens ki har jodi ke liye dono vectors dobara ghumao aur products jodo. Ye dheeme loop mein $n^2 d$ steps hain.

### Optimal

Speeds ko ek array mein rakho. Positions aur speeds ka outer product angles ki table hai; uske cosines aur sines even aur odd columns ko ek saath ghumate hain. Ghumi queries ko ghumi keys se aur $c^2 / \sqrt{d}$ se guna karo. Baad wale tokens ko minus infinity do, row ka maximum ghatao, phir `exp` lo aur row ke sum se divide karo.

## Code likho

Input padho, `attend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 d) hai aur extra space O(n^2) hai.

Aam galti: Score ko $c$ se sirf ek baar scale karna. Factor query par bhi hai aur key par bhi, isliye score ko uska square milta hai.

**Ghadi ki tez sui waisi rakho, dheemi ko aur dheema karo, aur scores ko thoda tez karo.**
