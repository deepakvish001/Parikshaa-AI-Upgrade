## Samasya

**Do tay orders ko ek taraazu par milao, har truck badlav ka time dekar, taaki har lot on time ho aur end sabse jaldi ho.**

```text
Input   Output
2 2 1   10
2 2
3 12
3 1
7 20
```

Pehle saare pyaaz lene se aloo lot 1 minute 8 par khatam hota hai, 7 ke baad. Pyaaz, aloo, aloo, pyaaz minute 10 par khatam hota hai.

## Samasya samjho

- Har truck apna order rakhta hai.
- Safai agle lot se pehle ginti hai, isliye wo lot ko late kar sakti hai.
- Pehla lot free hai.

> **Note:** Same counts aur same aakhri truck ke liye jaldi khatam hona kabhi nuksaan nahi karta.

## Hal tak pahuncho

### Example 1: ek urgent lot jo late ho jaata hai

2 minute ka ek pyaaz lot jiska cut-off 20 hai, aur 3 minute ka ek aloo lot jiska cut-off 3 hai, safai 4 minute. Pehle pyaaz lene se aloo lot 9 par khatam hota hai, late. Pehle aloo 3 par, safai 7 par aur pyaaz lot 9 par khatam hota hai.

**Kyun ye example?** Isse dikhta hai ki pehli choice ka order matter karta hai.

### Brute force

1000-1000 lots ke do orders ko milane ke 10^500 se bhi zyada tareeke hain.

### Optimal

`onion[i][j]` rakho: `i` pyaaz aur `j` aloo lots ke baad, aakhri pyaaz ho to sabse jaldi finish; `potato[i][j]` bhi waise hi. Pyaaz value `i-1` ki pyaaz value se seedha aati hai, ya aloo value me `s` jod kar. Lot ke minute jodo aur cut-off paar ho to reject karo. Aloo value bhi doosre truck ke liye waise hi. Sirf pichhli row chahiye. Jawab dono aakhri values me chhota.

## Code likho

Input padho, `cleanFinish` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-trucks-one-pan-cleaning-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har count-pair par ek hi value rakhna. Sahi truck par thoda late state aage ek safai bacha sakta hai.

**Badalne me cost ho to aakhri side state me honi chahiye.**
