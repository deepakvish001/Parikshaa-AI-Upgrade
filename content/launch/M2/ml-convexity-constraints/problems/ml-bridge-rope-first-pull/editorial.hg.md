## Samasya

**Naapi hui pehli jagah dhoondho jahan rassi ka slope girta hai, aur kitna girta hai.**

```text
Input       Output
2           -1 0.000000000
4           1 1.000000000
0 2 3 7
9 5 4 2
4
0 1 5 6
0 3 11 15
```

Case 1 mein slopes -2, -1 aur -0.5 kabhi nahi girte. Case 2 mein jagah 1 par slope 3 se 2 hota hai, isliye drop 1 hai.

## Samasya samjho

- Ek tukde ka slope uski rise hai, uske apne gap se divide ki hui.
- Barabar slopes theek hain: seedhi line bhi convex hai.
- Jawab wo jagah hai jo do slopes ke beech hai, isliye uska index pehle wale slope ke index se ek zyada hai.

> **Note:** Readings sirf ye dikha sakti hain ki curve convex nahi hai. Do jagahon ke beech rassi phir bhi kuch bhi kar sakti hai.

## Hal tak pahuncho

### Example 1: baadh ki rassi ke chaar khambe

Jagahein 0, 4, 5, 7 aur heights 8, 4, 2, 4. Slopes hain -4/4 = -1, -2/1 = -2 aur 2/2 = 1. Jagah 1 par slope -1 se -2 girta hai, isliye jawab 1 hai aur drop 1.

**Kyun ye example?** Rises -4, -2 aur 2 hain. Wo sirf badhti hain, isliye jo gap bhool jaaye use kuch galat nahi dikhta.

### Brute force

Beech ki har jagah par jaao aur uske dono taraf ke tukde compare karo. Isme ek hi pass lagta hai aur ye kaafi tez hai; poore numbers se division bhi bach jaata hai.

### Optimal

`np.diff` saari rises aur saare gaps deta hai, aur ek division se slopes milte hain. Har slope ko usse pehle wale mein se ghatao. Chhoot se upar ka pehla result maangi hui jagah par hai, aur aisa koi result na ho to shape convex hai.

## Code likho

Input padho, `first_pull` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Heights ka second difference lena. Wo jaanch barabar gaps ke liye bani hai; gaps alag hon to wo jhoothe alarm deti hai aur asli jagah chhod deti hai.

**Convex ka matlab hai slopes kabhi na girein, aur slope ko apna gap chahiye.**
