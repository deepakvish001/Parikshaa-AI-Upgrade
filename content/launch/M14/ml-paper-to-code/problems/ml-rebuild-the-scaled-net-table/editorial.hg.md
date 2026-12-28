## Samasya

**Pata karo ki kaunsa width rule aur depth rule net sizes ki chhapi hui table dete hain, phir chhooti hui rows nikalo.**

```text
Input                    Output
1                        1 0
1 16 32 10 8             24 24 40 4
3 2 2 16 2               14050 1149328
2
65 110 32 5562 485616
110 100 32 4314 409920
1
130 160 32
```

Pehli chhapi row ke baad sirf width rules 1 aur 2, depth rule 0 ke saath, bachte hain; doosri row mein 17.6 ka 16 bana, isliye sirf rule 1 bachta hai. Pooche gaye net mein channels 24, 24, 40 aur 4 blocks hain.

## Samasya samjho

- Factors sauvein hisson mein hain, isliye `110` matlab exact 1.10.
- Har channel number scale hota hai, stem aur head wale bhi.
- Block ke andar badhi hui width round ki hui input width ka $e$ guna hai; use dobara round nahi karte.

> **Note:** Chhape hue nets width ko 8 ke multiple tak round karte hain kyunki hardware ko wahi pasand hai. Guard rounding ko layer ka dasvein hisse se zyada kaatne se rokta hai.

## Hal tak pahuncho

### Example 1: ek width, chaar rules

Width 12 aur factor 0.90 se exact 10.8 banta hai, divisor 8. Nearest 8 deta hai. Guarded dekhta hai ki 8 < 9.72 hai aur 16 deta hai. Up 16 deta hai, down 8. Factor 1.20 par width 14.4 hai aur teen rules 16 par sehmat hain; sirf down 8 kehta hai.

**Kyun ye example?** Koi ek width chaaron rules ko alag nahi kar sakti, isliye kai rows chahiye.

### Brute force

Net ki har ek convolution likho, uske weights aur kaam jodo, aur rules ki 12 jodiyon aur saari rows ke liye dohrao.

### Optimal

z ko sauvein hisson ke poore number mein likho aur poore numbers ke division se round karo. Stage ka cost pehla block plus har baaki block ka barabar cost hai. Har jodi ko saari rows aur dono columns par jaancho; jo bachti hai wahi pooche gaye nets deti hai.

## Code likho

Input padho, `rebuild_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(12 * m * n) hai aur extra space O(n) hai.

Aam galti: Float mein `1.1 * 10` ko upar round karna: wo 11.000000000000002 hai, isliye depth 12 ban jaati hai. Doosra jaal hai ek row par fit hone wali pehli jodi par ruk jaana.

**Pehle ginti ko exact karo; phir table khud chhoota hua rule bata degi.**
