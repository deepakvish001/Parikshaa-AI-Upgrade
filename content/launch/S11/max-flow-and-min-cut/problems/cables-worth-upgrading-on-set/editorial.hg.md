## Samasya

**Wo saari cables batao jinki limit akele 1 badhane se set par sabse badi total bijli badhti hai.**

```text
Input   Output
4 4     2
1 2 5   2 3
2 4 2
1 3 3
3 4 4
```

Paanch units pahunchte hain. Cable 2 full hai jabki box 2 tak aur bijli aa sakti hai, aur box 4 set hi hai, to wo madad karti hai. Cable 3 bhi full hai aur box 3 cable 4 se aur bhej sakta hai. Cable 1 aur 4 me jagah bachi hai.

## Samasya samjho

- Cable sirf ek direction me kaam karti hai.
- Har cable akele parkhi jaati hai: baaki limits waisi hi rehti hain.
- Set tak pahunch hi na ho to koi akeli cable kaam nahi aati.

> **Note:** Sabse bada total box 1 se box n tak ka maximum flow hai.

## Hal tak pahuncho

### Example 1: ek ke baad ek do patli cables

Cable 1 se 2 ki limit 4 aur cable 2 se 3 ki limit 4 lo. Chaar units nikalte hain aur dono cables full hain. Pehli badhao: doosri ab bhi 4 par rokti hai. Doosri badhao: box 2 tak sirf 4 units aate hain. To jawab khaali hai.

**Kyun ye example?** Dono cables full hain aur dono sabse chhote cut par hain, phir bhi koi madad nahi karti. Full hona test nahi hai.

### Brute force

Har cable ko badhao aur naya maximum flow nikalo. 3000 cables matlab 3000 flows, bahut slow.

### Optimal

Ek maximum flow kaafi hai. u se v wali cable ko 1 badhana tabhi kaam aata hai jab residual graph me box 1 se box n tak path ban jaaye, aur wo path naye unit se hi jaayega. To box 1 se u tak pahunch honi chahiye, aur v se box n tak. Pehla set Dinic ki aakhri search se milta hai, aur doosra box n se ulti search se, un arcs par jinme abhi jagah hai. Phir har cable constant time me check hoti hai.

## Code likho

Input padho, `usefulCables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cables-worth-upgrading-on-set-run]]

Time complexity O(max flow + n + m) hai aur extra space O(n + m) hai.

Aam galti: har full cable list kar dena, ya us ek cut ki saari cables jo flow code se mil gaya.

**Cable tabhi kaam ki hai jab wo source ki pahunch wale hisse ko sink tak pahunchne wale hisse se jodti hai.**
