## Samasya

**Har jawab length ke liye poori badhat mein sabse bade kadam ka hissa aur mark tak pahunchne ki jagah nikalo.**

```text
Input                  Output
1                      0.500000000 1.750000000
3 2 0.5000             0.666666667 2.218750000
10 100 1000
0.2000 0.6000 1.0000
1 2
```

Per token dono kadam barabar hain. 2 tokens ke jawab par wahi model apni badhat ka do tihai aakhri kadam mein daalta hai, jabki model mein kuch nahi badla.

## Samasya samjho

- Chhalaang ek hissa hai, isliye use un lengths ke beech bhi mila sakte hain jinki values bahut alag size ki hain.
- Crossing $\log_{10} N$ ke axis par hai, aur do sizes ke beech ka tukda usi axis par seedha hai.
- Lamba jawab kabhi chhote jawab se pehle cross nahi karta.

> **Note:** Isse ye saabit nahi hota ki koi kaabiliyat kabhi achanak nahi aati. Bas itna ki sab-ya-kuch-nahi wala score akela saboot nahi hai.

## Hal tak pahuncho

### Example 1: thoda lamba jawab

Sizes 1, 10, 100 par p = 0.5, 0.8, 1 lo, k = 3 aur mark 0.4. Values 0.125, 0.512 aur 1 hain. Kadam 0.387 aur 0.488 hain, kul 0.875, isliye chhalaang 0.558 hai. Mark 0 se 1 ke raaste ka (0.4 - 0.125) / 0.387 = 0.711 hissa hai.

**Kyun ye example?** Token ka bada kadam pehle aata hai, phir bhi jawab ka bada kadam baad mein aata hai.

### Brute force

Exact fractions definition par chalte hain aur kuch nahi khote, par unke numbers hazaaron digits ke ho jaate hain. Aise do million bahut dheeme hain.

### Optimal

Row ko uski aakhri value se bhaag do: $A_k(i) / A_k(n) = (p_i / p_n)^k$. Hissa nahi badalta, aakhri entry 1 hai aur neeche $1 - (p_1 / p_n)^k$ hai, jo kabhi 0 nahi hota. Crossing ke liye asli powers theek hain, kyunki mark kam se kam 0.0001 hai. Mark wala pehla column aur usse pehla column seedha tukda dete hain.

## Code likho

Input padho, `measure_the_jump` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: Pehle powers lena aur ratio baad mein. Lambe jawab ke liye ye 0 bhaag 0 hai.

**Chhalaang ki taareef se pehle naap badlo aur phir dekho.**
