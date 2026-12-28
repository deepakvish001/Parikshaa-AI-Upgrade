## Samasya

**Poore batch ke liye ek saath, har asli shabd sirf apni aur pehle ke asli shabdon ki values mix kare.**

```text
Input     Output
1         10.000000
2 3 1 1   17.310586
3 2       20.000000
1         0.000000
1         40.000000
0         75.231883
50
1
2
1
2
5
80
0
1
10
20
30
999
40
80
```

Text 1 mein jagah 2 ke scores 1 aur 2 hain, isliye mix 10 · 0.268941 + 20 · 0.731059 = 17.310586 hai. Text 2 mein blank row 0 hai aur jagah 2 apni hi value 40 deti hai.

## Samasya samjho

- Blanks aage hon to sirf causal niyam unhe nahi chhupata: wo pehle ki jagah hain.
- Blank row ke paas koi allowed jagah nahi, isliye seedha softmax 0 ko 0 se divide karega.
- Pehla asli shabd hamesha sirf khud ko sunta hai.

> **Note:** Jab model ko text aage likhna ho tab blanks aage bhare jaate hain: tab har text ki aakhri jagah uska sabse naya shabd hai, aur agla shabd sab mein ek hi jagah se padha jaata hai.

## Hal tak pahuncho

### Example 1: ek blank, do shabd

`T` = 3, ek blank, `d` = 1. Jagah 3 ki query 1 hai aur keys 8, 0 aur 1. Blank ka score 8 kaat do, bache 0 aur 1: weights 0.27 aur 0.73. Values 10 aur 20 hon to output 17.31. Blank ke saath wo lagbhag aur kuch sunta hi nahi.

**Kyun ye example?** Bade number wala ek hi blank poori row bigaad sakta hai.

### Brute force

Text, sunne wale aur bolne wale par teen loops. 980 jagah ke 4 texts mein lagbhag 3,800,000 jode hain, seedhe Python mein bahut dheema.

### Optimal

Lengths se asli jagahon ki row banao, aur jagah ke numbers se neeche wala triangle. Axes jodkar dono ek table `(B, T, T)` ban jaate hain. Mana kiye scores minus infinity ho jaate hain, jinka exp 0 hai. Blank rows ke liye sabse bada score 0 aur jod 1 maano, taaki wo 0 nikle.

## Code likho

Input padho, `careful_batch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B * T^2 * (d + m)) hai aur extra space O(B * T^2) hai.

Aam galti: Softmax ke baad weights ko 0 karna. Baaki weights utne hi rehte hain jitne mana ki hui jagahon ke saath baant-te waqt the, aur unka jod 1 se kam hota hai.

**Mask scores par lagao, weights par nahi, aur sabse pehle lagao.**
