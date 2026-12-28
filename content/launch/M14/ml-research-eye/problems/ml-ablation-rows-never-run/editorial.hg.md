## Samasya

**Batao ki aadhi chali ablation table kaunse effects tay karti hai, kinhe mila deti hai, aur ek bataye effect ko free karne ke liye kitne kam runs chahiye.**

```text
Input                 Output
2                     2
2 2 1 2               0 1 1 1
00 11                 2
3 5 1 0               2
111 011 101 110 000   0 1 1 1 1 1 1
                      1
```

Sirf khaali aur poore model ke saath fayde ko do parts aur unki jodi mein kaise bhi baanto, sab chalega. Table base aur baaki teen ka sum tay karti hai, isliye 4 effects minus 2 facts se 2 blind changes bachte hain.

## Samasya samjho

- Baaki sab parts off wala run hi part ke effect ka raasta nahi; doosre runs ke sum aur farq bhi ginte hain.
- Free ka matlab hai ki koi blind change effect ko nahi chhoota, baaki table kitni bhi badi ho.
- Sirf extra runs ki ginti poochhi gayi hai.

> **Note:** Leave-one-out tables part ko akela kabhi nahi dikhati: wo part ko baaki sab ke saath uski jodiyon samet dikhati hain.

## Hal tak pahuncho

### Example 1: teen parts mein leave one out

Runs 111, 011, 101, 110 aur 000. Part 1 mein 1 jodo, part 2 se 1 ghatao, jodi (1,3) ko −1 aur jodi (2,3) ko +1 badlo: paanchon score waise hi rehte hain. Doosra blind change parts 1 aur 3 ke saath yahi karta hai. Yaani 2 independent hain, aur sirf base free hai. Run 100 base plus part 1 dikhata hai, isliye ek run part 1 ko free kar deta hai.

**Kyun ye example?** Har part ek baar hataya gaya, phir bhi ek bhi part ka effect pata nahi.

### Brute force

Groups ke liye effects ke saare sets aur extra runs ke saare sets aazmao. 8 parts par 256 settings aur do million se zyada triples hain, har ek ka apna elimination.

### Optimal

Table ko exact reduce karo. Jis pivot column ki row baaki columns mein zero hai wo free hai; warna wo har us column se judta hai jahan uski row zero nahi, aur isse groups bante hain. Extra runs ke liye target aur har setting se table ki rows nikaal do. Ek run kaafi hai agar koi bacha hissa target ke hisse ka multiple ho. Do kaafi hain agar do alag hisse target bhi nikaalne par ek doosre ke multiple ban jaayein: scaled rows ka set ye turant dikhata hai. Teen ke liye har setting ko baari baari nikaalo aur jaanch dohrao. Jodi ke liye chaar hamesha kaafi hain: dono on, ek on, doosra on, koi nahi on.

## Code likho

Input padho, `fewest_extra` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N^2 p) for N = 2^k settings and p effects hai aur extra space O(N p) hai.

Aam galti: Aam chaar-run wale comparison ke bache runs ginna. Doosri settings ke runs unki jagah le sakte hain.

**Ye poochho ki rows ka span kya hai, ye nahi ki kaunsa comparison dikh raha hai.**
