## Samasya

**Har `x` ke liye wo sabse chhota number batao jo `x` se kam na ho aur jiska binary roop dials se match kare.**

```text
Input       Output
1?0?        8
4           9
0 9 10 14   12
            -1
```

Dials `1?0?` se 8, 9, 12, 13 ban sakte hain. 10 ki maang ko 12 par koodna padta hai, aur 14 ki maang ke liye kuch nahi bacha.

## Samasya samjho

- Dials sabse bade bit se sabse chhote bit tak padhe jaate hain.
- Dial `L` se upar 1 wala number kabhi match nahi karta.
- Jawab `-1` tabhi hai jab saare chhapne wale numbers `x` se chhote hon.

> **Note:** Ek query me zyada se zyada 60 saste checks lagte hain.

## Hal tak pahuncho

### Example 1: beech me gap

Dials `?0?1` aur `x = 6` lo, jo `0110` hai. Ye match nahi karta: doosra dial 0 par atka hai. Bit 0 nahi uthta, kyunki uske upar ka hissa match nahi karta. `x` ke bits 1 aur 2 pehle se 1 hain. Bit 3 uthane par `1000` banta hai, phir atka 1 wapas aata hai: `1001`, yaani 9.

**Kyun ye example?** Isse dikhta hai ki raise kabhi kaafi upar jaana padta hai, aur neeche atke 1 wapas lagane padte hain.

### Brute force

`x`, `x + 1`, aur aise hi try karne me 10^17 numbers lag sakte hain. Dials ko baayein se bharna aur bekaar shuruaat kaatna sahi hai, par har visitor ke har dial par strings banti hain.

### Optimal

`x` match kare to wahi jawab hai. Warna jawab bada hai, to sabse upar wale alag bit par jawab me 1 aur `x` me 0 hai. Upar ke bits `x` jaise hain, to unhe dials se match karna hoga. Wo bit khud 1 ho sakne wala hona chahiye. Neeche ke bits sabse chhote hon: sirf atke hue 1. Neeche wala raise bit hamesha chhota number deta hai, isliye neeche se pehla legal bit lo.

## Code likho

Input padho, `firstTokens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-token-stamp-stuck-dials-run]]

Time complexity O(q·L) hai aur extra space O(q) hai.

Aam galti: upar se chalna aur jahan dial de wahan `x` copy karte jaana. Aage koi atka 0 aakar `x` se upar rehne ka raasta band kar deta hai.

**Kisi limit se thoda upar jaana ho to sabse neeche wala possible bit uthao aur baaki sab chhota rakho.**
