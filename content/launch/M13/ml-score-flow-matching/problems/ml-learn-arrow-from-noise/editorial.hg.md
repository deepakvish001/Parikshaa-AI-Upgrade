## Samasya

**Model ke teeron ko us noise se jaancho jo sach mein jodi gayi thi, sabse achhe teeron se compare karo, aur teeron se saaf photo banao.**

```text
Input     Output
1         0.000000 0.000000
2 1 2 1   0.250000 1.000000
1 2       1.000000
0
4
0
1
1
-0.25
```

Kharaab photo 2 hai aur sabak -1 / 2 = -0.5 hai. Model ka loss 4 * 0.25 * 0.25 = 0.25 hai. Dono photos ka chance barabar hai, isliye sabse achha teer 0 hai aur 4 * 0.25 = 1 deta hai. Saaf andaaza 2 + 4 * (-0.25) = 1 hai.

## Samasya samjho

- Pehla column model ke teer leta hai, doosra sabse achhe teer.
- `clean` model ke teeron se banta hai, sabse achhe teeron se nahi.
- Har level ka average uski apni rows par hai.

> **Note:** Sabse achha teer bhi loss 0 tak nahi pahunchta, kyunki ek kharaab photo kai saaf photos se ban sakti hai. Jo bachta hai wo koi nahi seekh sakta.

## Hal tak pahuncho

### Example 1: ek photo, chhota noise

Photo 5, sigma 0.5, noise 2: kharaab value 6 hai aur sabak -4. Teer -3 ki cost 0.25 * 1 = 0.25 hai, aur saaf andaaza 6 - 0.75 = 5.25 hai.

**Kyun ye example?** Noise chhota hai phir bhi teer bada hai, isiliye sigma squared wala weight chahiye.

### Brute force

Rows aur photos par loop chalao. 2000 rows, 300 photos aur 8 numbers par ye plain Python mein lagbhag 5 million chhote steps hain.

### Optimal

Row ke log density ka gradient `(p - y) / sigma^2` hai, yaani `-e / sigma`. Poore collection ka gradient `(p_j - y) / sigma^2` ka average hai, har photo ke chance se weighted: do guna variance se bhaag di hui minus squared distance ka softmax. Isliye sabse achha teer `(average photo - y) / sigma^2` hai, aur average photo `y + sigma^2 * arrow` hai. `bincount` se losses level ke hisaab se jodo aur ginti se bhaag do, jo kam se kam 1 ho.

## Code likho

Input padho, `arrow_lesson` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b m d) hai aur extra space O(b m d) hai.

Aam galti: Logs ka seedha `exp` lena. Noise 60 ho to float mein sab 0 ho jaate hain.

**Jo noise tumne joda wahi sabak hai; uska average hi teer hai.**
