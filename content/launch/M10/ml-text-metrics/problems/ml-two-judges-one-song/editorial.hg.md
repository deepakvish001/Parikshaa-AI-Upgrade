## Samasya

**Batao ki do judge kitni baar sehmat hain, kismat se kitni baar hote, aur kismat se aage kitni sehmati bachti hai.**

```text
Input       Output
2           0.600000 0.440000 0.285714
5 3         1.000000 1.000000 1.000000
0 0 1 0 2
0 1 1 0 0
3 4
2 2 2
2 2 2
```

Case 1 mein judges 0.6 lines par sehmat hain, par sirf unki aadatein hi 0.44 de deti. Kismat jo 0.56 khaali chhodti hai, usmein se wo 0.16 paate hain, yaani 0.285714.

## Samasya samjho

- Dono count arrays ki jagah `c` ka matlab ek hi mood hona chahiye, isliye dono ki lambai `k` hai.
- Jo mood ek judge ne kabhi use nahi kiya, wo kismat wale hisse mein 0 jodta hai.
- Aakhri number negative ho sakta hai.

> **Note:** Ye maap model train karne se pehle kaam aata hai: agar do log hi labels par sehmat nahi, to model unhe achhe se nahi seekh sakta.

## Hal tak pahuncho

### Example 1: das loriyan

Dono judge 10 mein se 9 gaanon ko calm aur 1 ko sad bolte hain, par alag alag gaanon ko. Wo 8 gaanon par sehmat hain: 0.8. Kismat 0.81 + 0.01 = 0.82 deti hai. Kismat se aage: -0.02 / 0.18, lagbhag -0.111.

**Kyun ye example?** 0.8 ki sehmati achhi lagti hai, phir bhi ye kismat se thodi kharab hai.

### Brute force

Ek judge ki har line ko doosre ki har line se jodo aur barabar jodiyan gino. Sahi hai par n squared steps leta hai, 100,000 lines par 10 billion.

### Optimal

Mood c wali barabar jodiyan a_c guna b_c hain. Isliye har judge ke moods ek baar gino aur dono count arrays ka dot product lo. Kismat 1 wala case pakadne ke liye use poore numbers mein n squared se milao.

## Code likho

Input padho, `agreement` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(k) hai.

Aam galti: Har count array ko us judge ke apne sabse bade mood par khatam hone dena. Tab lambaiyan alag hoti hain aur product fail hota hai ya moods mil jaate hain.

**Sehmati ka matlab tabhi hai jab kismat se milne wala hissa hata diya jaaye.**
