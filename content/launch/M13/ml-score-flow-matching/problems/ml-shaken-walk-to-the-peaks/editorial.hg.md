## Samasya

**Diye gaye noise ke saath kan ko blurred mixture ke teer par level ke baad level chalao, aur batao ki har ek kis jagah pahuncha.**

```text
Input            Output
1                4.080000
1 1 1 1 1 0.64   1.000000
1
3
1
0
4
0.5
```

Blurred variance 4 hai, isliye 4 par teer -1 hai. Nayi position 4 - 0.32 + 0.4 = 4.08 hai. Jagah ek hi hai, isliye uska share 1 hai.

## Samasya samjho

- Blur variance mein judta hai: `var + sigma^2`, na ki `var + sigma`.
- Ant ke shares bina blur wali density se bante hain.
- Kisi level ka step uske blur ke square se scale hota hai.

> **Note:** Noise na ho to saare kan sabse paas ki choti par chadh kar ruk jaayein. Noise ki wajah se bheed poori density jaisi dikhti hai, sirf uski choti jaisi nahi.

## Hal tak pahuncho

### Example 1: scale par rakhi do dawaatein

Centres -1 aur 1, barabar weights, blurred variance 1, kan 1 par. Logs -2 aur 0 hain, isliye chances 0.119 aur 0.881. Khichaav -2 aur 0 hain, isliye teer -0.238 hai.

**Kyun ye example?** Centre par bhi teer 0 nahi hai, kyunki doosri jagah thoda kheenchti rehti hai.

### Brute force

Ek ek kan aur ek ek jagah par chalo. Jawab wahi hai, par 40,000 noise numbers guna 8 jagah plain Python mein dheema hai.

### Optimal

Sum ke log ka gradient hisson ke gradients ka sum hai, kul sum se bhaag dekar, isliye har jagah ka apna teer us chance ke hisaab se ginta hai ki kan wahan se aaya. Weight guna density ke logs poore `(n, K)` table mein nikalo, `d / 2` guna variance ke log wala constant rakho, har row ka maximum ghatao, phir `exp` lo aur bhaag do. Centres tak ke raaston ka `(n, K, d)` array saare teer ek saath deta hai.

## Code likho

Input padho, `shaken_walk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L T n K d) hai aur extra space O(n K d) hai.

Aam galti: Normalising constant hata dena kyunki ek Gaussian mein wo kat jaata hai. Mixture mein jagahon ke variance alag hain, isliye wo rehta hai.

**Khichaav ka average chance se lo, aur chances logs mein nikalo.**
