## Samasya

**Strip ko 1 se top tak ke codes me kaatne ke tareeke gino.**

```text
Input   Output
25      8
12125
```

top 25 ke saath strip 12125 8 tareekon se kat sakti hai, kyunki 12, 21 aur 25 sab valid codes hain.

## Samasya samjho

- Har digit theek ek code me hai.
- Code kabhi 0 se shuru nahi hota.
- Code zyada se zyada `top` hai.

> **Note:** 0 code ka doosra ya teesra digit hi ho sakta hai, pehla nahi.

## Hal tak pahuncho

### Example 1: zero wali chhoti strip

top 30 aur strip 2103 lo. Reading 2, 10, 3 chalti hai. 21 ke baad 03 zero se shuru hota hai, to mana. 2, 1, 03 bhi mana. Sirf 2, 10, 3 bachti hai, yaani 1.

**Kyun ye example?** Zero zyadatar cuts hata deta hai aur leading zero ka niyam dikhata hai.

### Brute force

Shuru se recursion: 1, 2 ya 3 digit ka pehla code try karo aur baaki gino. Wahi suffix baar-baar aate hain aur time exponential badhta hai.

### Optimal

Har position ka jawab yaad rakho, to recursion table ban jaata hai. ways(i) pehle i digits ki readings hai. Aakhri code 1, 2 ya 3 lamba hota hai; allowed ho to ways(i - length) jodo. ways(0) 1 hai. Sirf teen pichhli values padhi jaati hain, to array ki jagah teen variables rakho.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-serial-strip-model-cod-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: 05 jaise tukde ko code 5 maan lena.

**Recursion, phir memo, phir table, phir sirf zaroori values.**
