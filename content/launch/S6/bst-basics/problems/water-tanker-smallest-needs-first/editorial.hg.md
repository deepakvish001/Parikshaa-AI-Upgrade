## Samasya

**Sabse chhoti zaroorat se tab tak paani do jab tak koi fit na ho, aur ginti aur bacha paani batao.**

```text
Input    Output
6        4 3
8 2 3
5 4 5
12 6 0
3 0 0
6 0 0
10 0 0
25
```

3, 5, 6 aur 8, 25 me se 22 drum lete hain. Agli zaroorat 10 hai, to 4 ghar aur 3 drum bache.

## Samasya samjho

- Paani zaroorat ke kram me milta hai, chhoti pehle.
- Kisi ghar ko aadha paani nahi milta.
- Paani aur kul zaroorat 32 bit se bahut bade hain.

> **Note:** Ek zaroorat fit na ho to baad wali saari badi hain aur wo bhi fit nahi hongi.

## Hal tak pahuncho

### Example 1: kam padne wala tanker

Zarooratein 2, 7, 9 aur w = 10. 2 do, bache 8. 7 do, bacha 1. 9 fit nahi. Jawab 2 ghar aur 1 drum.

**Kyun ye example?** Aakhir me thoda paani bachta hai jo kisi ke kaam ka nahi.

### Brute force

Har baar agli sabse chhoti zaroorat ke liye saare ghar dekho. 30000 gharon me ye karib 900 million checks hain.

### Optimal

Tree ka inorder walk zarooratein badhte kram me deta hai. Left jaate hue push karo, ek ghar pop karo, zaroorat paani se badi ho to ruko, warna ghatao, gino aur right jao. Sort nahi karna padta aur walk jaldi khatam ho sakta hai.

## Code likho

Input padho, `homesServed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-tanker-smallest-needs-fi-run]]

Time complexity O(n) hai aur extra space O(h) hai.

Aam galti: paani ya total ke liye int lena.

**Jawab pata chalte hi inorder walk rok sakte ho.**
