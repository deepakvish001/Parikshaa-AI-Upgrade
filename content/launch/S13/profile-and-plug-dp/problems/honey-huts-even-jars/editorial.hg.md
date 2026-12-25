## Samasya

**Sabse kam daam me roads banao taaki huts ke har group me jars ki ginti even ho.**

```text
Input   Output
2 3     13
3 2 1
4 1 5
4 6
7 3
2 8 5
```

Odd huts wo hain jinme 3, 1, 1 aur 5 jars hain. Upar wali row se 3 ko 1 se jodne me 10 lagte hain, aur 1 ko 5 se jodne me 3. Kul 13.

## Samasya samjho

- Sirf odd ya even matter karta hai, jars ki ginti nahi.
- Daam `-1` matlab us jagah road nahi hai.
- Saari huts even hon to jawab `0` hai.

> **Note:** Farm patla hai, isliye hum hut dar hut chal sakte hain aur sirf border yaad rakhte hain.

## Hal tak pahuncho

### Example 1: ek odd centre

1 jar wali ek hut lo aur uske teen neighbours, har ek me 1 jar. Har road ka daam 1 hai. Centre tak ki teen roads 4 jars ka ek group banati hain, daam 3. Centre par teen roads hain aur uske jars odd hain.

**Kyun ye example?** Isse dikhta hai ki ek hut ko do se zyada roads lag sakti hain.

### Brute force

Roads ka har set try karo. Sabse bade farm me 800 se zyada roads hain, isliye ye kabhi khatam nahi hota.

### Optimal

Bina cycle wala sabse sasta plan lo. Agar kisi road ke dono taraf total even hai, to use hata do. Ab har road ke dono taraf total odd hai, aur ek hut par ginne se milta hai: uski roads odd hain theek tab jab uske jars odd hain. Ulti taraf, is niyam wala har plan sahi hai, kyunki group me road ke ends ki ginti even hoti hai. Isliye state border paar karne wali har road ka ek bit hai. Har hut par parity do hi options chhodti hai.

## Code likho

Input padho, `roadCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-huts-even-jars-run]]

Time complexity O(n · m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: groups ko state me rakhna. Chalta hai, par states bahut zyada ho jaate hain.

**Connectivity store karne se pehle poocho ki kya har vertex ka ek niyam wahi baat kehta hai.**
