## Samasya

**Har step par naapo ki likhne wala kitna shak mein hai, aur pehla hissa dhoondo jahan wo lagataar `r` steps tak lagbhag pakka hai.**

```text
Input                         Output
1                             2.000000 1.000000 0.000000 0.468996
4 4 2 0.900                   4.000000 2.000000 1.000000 1.384145
0.2500 0.2500 0.2500 0.2500   2
0.5000 0.5000 0.0000 0.0000
1.0000 0.0000 0.0000 0.0000
0.9000 0.1000 0.0000 0.0000
```

Entropies 2, 1, 0 aur 0.469 hain. Line 0.9 hai, isliye steps 2 aur 3 length 2 ka pehla hissa hain.

## Samasya samjho

- Logarithm ka base 2 hai, isliye jawab bits mein hai.
- Do ki power entropy bits ko wapas choices ki ginti mein badal deti hai.
- Jawab wo step hai jahan hissa shuru hota hai, wo nahi jahan pata chalta hai.

> **Note:** Sirf kam entropy koi kharabi nahi hai. "Once upon a" ke baad lagbhag har likhne wale ko agla word pata hota hai. Aise kai steps ek saath hon tabhi loop lagta hai.

## Hal tak pahuncho

### Example 1: paanch steps

Entropies 0.3, 1.2, 0.4, 0.2, 0.1 hain, line 0.5 hai aur `r` 3 hai. Counter 1, 0, 1, 2, 3 chalta hai. Step 4 par wo 3 hota hai, isliye hissa step 4 - 3 + 1 = 2 par shuru hua.

**Kyun ye example?** Pehla neecha step akela hai, isliye counter ko 0 par wapas jaana padta hai.

### Brute force

Har pehle step ke liye agle `r` steps dobara dekho. 60,000 steps aur 30,000 ke `r` par ye 900 million tak nazar daalna hai.

### Optimal

Jahan chance 0 hai wahan 1 rakho; uska logarithm 0 hai, isliye word kuch nahi jodta. Chances se guna karo, words par sum lo aur sign badlo: saari entropies ek saath mil jaati hain. Phir ek counter steps par chalta hai. Line ke neeche wo 1 badhta hai, warna 0 ho jaata hai. Pehli baar jab wo `r` ho, jawab mil gaya.

## Code likho

Input padho, `read_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n) hai aur extra space O(m n) hai.

Aam galti: 0 guna 0 ke logarithm par bharosa karna. NumPy use `nan` banata hai, aisa ek word poori row bigaad deta hai, aur `nan` kabhi line ke neeche nahi hota.

**Entropy batati hai ki chunav kitna khula hai, aur sirf lagataar kam values batati hain ki likhne wala atak gaya hai.**
