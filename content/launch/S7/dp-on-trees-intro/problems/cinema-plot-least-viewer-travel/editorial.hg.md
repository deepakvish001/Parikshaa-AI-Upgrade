## Samasya

**Plot wale gaon me se wo dhoondho jahan saare viewers milkar sabse kam safar karein.**

```text
Input       Output
5           2 70
1 2 9 3 4
0 1 0 1 1
1 1 2 2
2 3 1 5
```

Gaon 1 ki cost sabse kam 68 hai, par uspar plot nahi. Gaon 2 ki cost 70 hai, jo allowed me best hai.

## Samasya samjho

- Har viewer ginta hai, to 9 viewers wala gaon ek viewer se nau guna zor se kheenchta hai.
- Sadkon ki length alag alag hai, aur doori km me hai.
- Cinema ko plot chahiye, par viewers kahin bhi reh sakte hain.

> **Note:** Cost badi ho sakti hai, to use 64-bit numbers me rakho.

## Hal tak pahuncho

### Example 1: ek sadak par khisakna

2 aur 6 viewers wale gaon aur 4 km ki ek sadak lo. Gaon 1 par cost 6 guna 4, yaani 24. Gaon 2 par jao: 6 viewers 4 km paas aate hain aur 2 viewers 4 km door. Badlaav 4 guna (8 - 12) = -16 hai, to cost 8 hai.

**Kyun ye example?** Humne dooriyan dobara nahi jodi. Ek formula ne cinema ko sadak paar kara diya.

### Brute force

Har plot wale gaon se tree search karo. 100000 plots ho to ye karib 10 billion steps hain.

### Optimal

Pehle size[v] nikaalo, yaani v ke subtree ke viewers, gaon n se 2 tak. Gaon 1 ki cost size[v] * length[v] ka jod hai, kyunki utne viewers wo sadak paar karte hain. Phir aage chalo: cost[v] = cost[parent] + length[v] * (T - 2 * size[v]). Parent ka number chhota hai, to uski cost taiyaar hai. Aakhir me plot wale gaon dekho.

## Code likho

Input padho, `cinemaSpot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-plot-least-viewer-trave-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sab gaon me sabse sasta dhoondhna, ya sasti taraf chalte jaana, bina dekhe ki plot kahan hai.

**Rerooting ek root poora nikaalta hai, phir root ko ek edge karke khiskata hai.**
