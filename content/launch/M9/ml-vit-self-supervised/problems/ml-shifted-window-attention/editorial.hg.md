## Samasya

**Har tile sirf apne tukde ki tiles par attention kare, har doori ke liye ek seekhe hue bias ke saath.**

```text
Input     Output
1         2.000000
2 4 1 1   4.500000
2 2 0 1   4.500000
1         8.500000
2         2.000000
4         4.500000
8         4.500000
3         8.500000
5
7
9
0
0
1
0 0 0
0 0 0
0 0 0
```

Ek column ke shift se chaar columns 1, 2 aur 1 column ke tukdon mein bant-te hain, aur zero scores par har output apne tukde ka mean hai.

## Samasya samjho

- Baad shift se tay hoti hai, photo ke kinaare se nahi.
- Bias poochne wali tile minus jawab dene wali tile par nirbhar hai.
- Outputs photo ke kram mein wapas aate hain.

> **Note:** Har tile ka kaam window ke size jitna hai, photo kitni bhi badi ho. Isliye aise models badi images padh paate hain.

## Hal tak pahuncho

### Example 1: aath columns, window 4, shift 1

Baad columns 1 aur 5 ke baayein hai. Tukde hain column 0, columns 1 se 4 aur columns 5 se 7. Ek baayein khiskane par row 1 2 3 4, 5 6 7 0 banti hai. Doosre block mein do tukde hain, isliye 0 ki 5, 6 aur 7 se baat nahi ho sakti.

**Kyun ye example?** Isse dikhta hai ki chhote tukde hamesha milkar poore blocks bante hain: 1 ka tukda aur 3 ka tukda milkar 4.

### Brute force

Har tile ke liye uske tukde par chalo aur ek softmax karo. Sabse bade size par ye 4096 tiles, 64 saathi aur 8 numbers hain, do million se zyada multiplications aur Python mein utne hi aur steps.

### Optimal

Tukdon ko number do, phir tokens aur numbers dono ko shift se upar aur baayein roll karo. Dono ko ek window ke blocks mein reshape karo. Ab ek batched product se saare scores milte hain; bias table block ke andar ki jagahon ke farq se padhi jaati hai, sab blocks ke liye wahi. Jahan tukda numbers alag hon wahan minus infinity rakho, stable softmax lo, values mix karo, blocks kholo aur wapas roll karo.

## Code likho

Input padho, `fenced_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H W mh mw d) hai aur extra space O(H W mh mw) hai.

Aam galti: Mile hue pairs ko roke bina roll karna. Shapes sahi hain aur numbers theek lagte hain, par photo ka baayan kinaara daayein kinaare ki sunta hai.

**Roll karo, roko, attention lagao, wapas roll karo: chaar chhote kadam, aur kinaare ke kisi tukde ko alag code nahi chahiye.**
