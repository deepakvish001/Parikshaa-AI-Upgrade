## Samasya

**Ek dher ke liye teen numbers do: results ke liye entropy aur Gini, aur amounts ke liye variance.**

```text
Input                     Output
2                         1.000000 0.500000 50.000000
3 4                       0.811278 0.375000 2.000000
4 0 4
10.00 20.00 20.00 30.00
2 3
1 3
5.00 5.00 8.00
```

Do results ka hissa aadha-aadha hai. Dono entropy mein aadha bit jodte hain, isliye wo 1 hai, aur Gini number 1 - 0.25 - 0.25 = 0.5 hai.

## Samasya samjho

- Zero ka matlab dher shuddh hai: har file ka result ek hi hai, ya har amount ek hi hai.
- Entropy bits mein gini jaati hai, isliye logarithm ka base 2 hai.
- Khaali result input ka hissa hai, par dher ka hissa nahi.

> **Note:** Decision tree aise sawaal poochta hai jinse ye numbers girte hain. Entropy aur Gini ko lagbhag hamesha wahi sawaal pasand aate hain; Gini thoda sasta hai kyunki usme logarithm nahi hai.

## Hal tak pahuncho

### Example 1: aath files ka dher

Counts 6, 2, 0 se hisse 0.75, 0.25 aur 0 bante hain. Entropy 0.75 guna 0.415 plus 0.25 guna 2 hai, yaani 0.811. Gini 1 - 0.5625 - 0.0625 = 0.375 hai.

**Kyun ye example?** Teesra result khaali hai, aur usse kuch nahi badalna chahiye.

### Brute force

Do loop, ek counts par aur ek amounts par, aur khaali results ke liye ek `if`. Kharch kam hai, par har step dheema Python step hai.

### Optimal

Counts ke poore array ko uske jod se divide karo. Mask se 0 se bade hisse chuno aur hissa guna (ek bata hissa) ka logarithm jodo. Square mein saare hisse chal sakte hain. Amounts mein se mean ghatao, square karo aur mean lo: isse amounts ki ginti se hi divide hota hai, jaisa maanga gaya hai.

## Code likho

Input padho, `how_mixed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + m) hai aur extra space O(k + m) hai.

Aam galti: Ye ummeed ki 0 guna 0 ka logarithm 0 ban jayega. Computer minus infinity deta hai, phir nan, aur nan poore sum mein phail jaata hai.

**Khaali results ko pehle mask se hatao, phir ek chhoti line har dher ke liye kaam karti hai.**
