## Samasya

**Har token ko un blocks ke tokens ka softmax mean do jinhe uska block sun sakta hai, poori table banaye bina.**

```text
Input         Output
1             35.000000
7 1 1 2 1 3   35.000000
0             35.000000
0             35.000000
0             40.000000
0             40.000000
0             42.000000
0
0
1
1
1
1
1
1
1
10
20
30
40
50
60
70
0 2
3 0
0 2
```

Pehla block, block 1 ka padosi bhi hai, aur pair `0 2` do baar likha hai, phir bhi har block ek baar ginta hai, isliye seedhe means 35, 40 aur 42 hain.

## Samasya samjho

- Rules blocks ki baat karte hain, aur ek block ke saare tokens ka "kaun suna jaata hai" ek hi hota hai.
- Aakhri block chhota ho sakta hai, isliye uska ant `n` hai, `b` ka multiple nahi.
- Pair ek taraf ka hai, aur shuru ke blocks ko sab sunte hain par wo sabko nahi sunte.

> **Note:** Blocks kam hon to kaam text ki lambai ke saath seedha badhta hai.

## Hal tak pahuncho

### Example 1: do do ke blocks mein aath tokens

Queries 0 hain, values 1 se 8 hain, aur `g` 1 hai. Block 0 blocks 0 aur 1 sunta hai: 1, 2, 3, 4 ka mean 2.5 hai. Block 3 blocks 0, 2 aur 3 sunta hai: 29 / 6 = 4.833333. Agar block 0 apne liye do baar gina jaata, to uska mean 13 / 6 = 2.166667 reh jaata.

**Kyun ye example?** Block 0 do baar aata hai, khud ke roop mein aur shuru ke block ke roop mein, isliye dikhta hai ki do baar ginne se kya hota hai.

### Brute force

Tokens ke har jode par teeno rules dekho. 7,000 tokens par ye 49 million jode hain, aur unki table 392 MB leti hai, limit se zyada.

### Optimal

Ek baar mein ek block lo. `i - 1`, `i`, `i + 1`, pehle `g` numbers aur extra numbers ko ek set mein daalo, aur text ke bahar wale hata do. Unke token positions ko ek index array mein jodo. Block ki queries aur un keys ka product chhoti score table hai; har row ka maximum ghatao, `exp` lo, row sum se divide karo aur chuni hui values se multiply karo.

## Code likho

Input padho, `chosen_block_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S · (d + m)), S being the number of heard pairs hai aur extra space O(n · (d + m)) and one small table a block hai.

Aam galti: Teeno tarah ke blocks ko ek ke baad ek jodte jaana. Do baar aaya block softmax mein double weight le leta hai.

**Pehle sune jaane wale blocks ka set tay karo, phir us chhote set par aam attention chalao.**
