## Samasya

**Jab ek chauthai training yields bilkul galat hon, tab naye kheton ki asli yield batao.**

```text
Input      Output
1          20.0000
0 10 3 1   40.0000
10 20      20.0000
80 40
20.5 200
70.5 40
30 20
90 0
10 20
80 40
30 20
70.5 40
20.5
90
30
```

200 aur 0 akele khet hain, unke saamne kai khet ek hi baat kehte hain. Chhoti readings ki beech wali value 20 hai aur badi readings ki 40.

## Samasya samjho

- Error asli yields se naapa jaata hai, register se nahi.
- Kharab taraazu zyadatar upar ki taraf galti karte hain, isliye mean har jagah upar khinchta hai.
- Effects judte hain, har ek ek reading ka.

> **Note:** Bade numbers hata dena sirf aadha kaam karta hai: 30 wala khet 60 likha ho to accha khet lagta hai.

## Hal tak pahuncho

### Example 1: paanch kheton wali ek leaf

Leaf mein errors 2, 3, 4, 90 aur 400 hain. Mean 99.8 hai, median 4. Rate 0.1 par leaf lagbhag 10 se hilti hai ya 0.4 se.

**Kyun ye example?** Teen theek khet do kharab ko tabhi harate hain jab vote gine jaayein, size nahi.

### Brute force

Plain Python mein ek-cut rules jodo, har ek har reading ke 20 hisson ke signs se milta hai. Chhote districts par chalta hai, par har round saare kheton par loop karta hai.

### Optimal

Absolute loss ka slope error ka sign hai, isliye har khet taakat 1 se kheenchta hai. Median se shuru karo. Har round mein bin counts signs ke liye sabse acche cuts dete hain, aur do level ke tree ki har leaf apne median error ka dasvaan hissa jodti hai. Har leaf mein kam se kam 4 percent khet rehte hain, isliye kharab taraazu kam hi rehte hain. 300 rounds mein chhote steps har effect bana dete hain.

## Code likho

Input padho, `predict_yield` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · p · n) hai aur extra space O(n · p) hai.

Aam galti: Signs par fit karna par leaves mein mean bharna. Tab kharab numbers leaves se andar aa jaate hain.

**Loss is hisaab se chuno ki ek galat jawab ko kitna karne dena hai.**
