## Samasya

**Chitthiyon ke saare kramon par chakkaron ki average ginti nikaalo.**

```text
Input     Output
4         7 2
5 9 5 7
```

Chitthiyaan village 5, 9, 5 aur 7 ki hain. Chitthiyon ki 6 jodiyon me se sirf village 5 wali jodi barabar hai, to do padosi 5/6 chance se alag hote hain. Jawab 1 + 3 · 5/6 = 7/2 hai.

## Samasya samjho

- Chakkar pehli chitthi par aur village ke har badlav par lagta hai.
- Same village ki chitthiyaan bhi kramon me alag-alag chitthiyaan hain.
- Jawab sirf is par nirbhar hai ki har village ki kitni chitthiyaan hain.

> **Note:** Ye average kam hi poora number hota hai, isliye ise reduced fraction me print karte hain.

## Hal tak pahuncho

### Example 1: do village, teen chitthiyaan

Villages 1, 1, 2 lo. 2 wali chitthi ki teeno jagah barabar sambhav hain: kram 211, 121 aur 112 me 2, 3 aur 2 chakkar lagte hain. Average 7/3 hai. Formula bhi (3 + 9 − 5) / 3 = 7/3 deta hai.

**Kyun ye example?** Ye itna chhota hai ki har kram likh sakte hain, aur isme ek repeat hone wala village bhi hai aur ek akela bhi.

### Brute force

Saare kram bana kar chakkar ginna sahi hai par n! kram lagte hain. 15 chitthiyaan bhi bahut zyada hain, aur humare paas 100000 tak hain.

### Optimal

Maano X(i) 1 hai agar position i par chakkar lagta hai, warna 0. Chakkar X(1) + ... + X(n) hain, aur sum ki expectation, expectations ka sum hoti hai, chahe markers ek doosre par nirbhar hon. X(1) hamesha 1 hai. i > 1 ke liye positions i − 1 aur i ki do chitthiyaan alag chitthiyon ki ek uniformly random ordered jodi hain. Aisi n(n − 1) jodiyaan hain, aur c chitthiyon wala village c(c − 1) barabar jodiyaan deta hai. To alag hone ka chance (n² − S) / (n(n − 1)) hai, jahan S c² ka sum hai. n − 1 se guna karke 1 jodo to (n + n² − S) / n milta hai. Group sizes ke liye codes sort karo.

## Code likho

Input padho, `shelfTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shuffled-letters-shelf-t-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Chance ke liye 1 − S/n² lena maanta hai ki wahi chitthi apne bagal me aa sakti hai. Aur n² 10^10 tak jaata hai, to 64 bit chahiye.

**Expected ginti ke liye har jagah ka ek chhota haan-ya-na marker jodo.**
