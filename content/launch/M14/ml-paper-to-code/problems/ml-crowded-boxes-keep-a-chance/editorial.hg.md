## Samasya

**Overlap karne wale masks ke scores ek hi baar, sab ek saath, kam karo aur sabse achhe report karo.**

```text
Input                   Output
1                       4 3.00000000 0.56666667 3.60000000
4 8 5 linear 1 0.2 10   4
0 0.9 99990000          0 0.90000000
0 0.8 04999000          2 0.70000000
0 0.7 00019999          3 0.60000000
1 0.6 99900000          1 0.48000000
```

Candidate 1 candidate 0 ka hissa dohrata hai aur 0.48 par girta hai. Candidate 2 sirf candidate 1 ko chhoota hai, jis par khud shak hai, isliye uska score 0.7 hi rehta hai.

## Samasya samjho

- Digits do baar kaam aate hain: `cut` ke saath mask banate hain, aur mask ke upar score banate hain.
- Sabse bada overlap $c$ sirf usi class ke pehle ke masks ko dekhta hai.
- Divisor mein us mask ka $c$ hai jo vote deta hai, us mask ka nahi jise parkha ja raha hai.

> **Note:** Copies ko chhodne se kuch nahi khota. Barabar masks mein se pehle wale ka $j$ ke saath wahi overlap hai, aur uska chhota $c$ uske vote ko kam se kam utna hi strong banata hai.

## Hal tak pahuncho

### Example 1: teen masks ki chain

Ek class ke teen masks ke liye $o_{01} = 0.5$, $o_{12} = 0.5$ aur $o_{02} = 0$ hai, linear kernel ke saath. Tab $c$ hai 0, 0.5, 0.5. Mask 1 ko 0.5 milta hai. Mask 2 ko mask 0 se 1 aur mask 1 se 0.5 / 0.5 = 1 milta hai, isliye uska poora score bachta hai.

**Kyun ye example?** Isse divisor ka kaam dikhta hai: mask 1 shayad mask 0 ka hi repeat hai, isliye wo mask 2 ko neeche nahi dhakel sakta.

### Brute force

Masks ki har jodi ko pixel dar pixel milao. 580 pixels ke 1500 masks ke liye ye 60 crore se zyada steps hain.

### Optimal

Masks ko zeros aur ones ki rows maano, to M guna uska transpose saari jodiyon ke saajhe pixels ginta hai, aur uske diagonal par sizes hain. Diagonal ke upar ki barabar class wali jodiyan rakho. Column ka maximum $c$ hai. Har row ko usi row ke $f(c)$ se divide karo, jahan koi vote nahi wahan infinity likho, aur column ka minimum lo, zyada se zyada 1.

## Code likho

Input padho, `decay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · P), inside one matrix product hai aur extra space O(n^2 + n · P) hai.

Aam galti: Galat axis par divide karna. Table square hai, isliye kuch crash nahi hota; sirf masks ki chain galat numbers dikhati hai.

**Jab har step sirf purane overlaps padhta hai, to picks ka poora loop ek maximum aur ek minimum ban jaata hai.**
