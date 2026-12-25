## Samasya

**Theek k shots ke teen alag blocks chuno jinka total sabse bada ho, aur unke pehle shots batao.**

```text
Input                 Output
10 2                  1 5 8
4 5 1 2 9 8 1 7 7 2
```

Starts 1, 5 aur 8 ki clips ke totals 9, 17 aur 14 hain. Koi bhi doosri teen alag clips 40 se kam banati hain.

## Samasya samjho

- Clip theek `k` lagataar shots hai, clips chhoo sakti hain par shot share nahi karti.
- Jawab teen starting numbers hain, 1 se gine hue.
- Totals barabar hon to sabse pehla pehla number jeetta hai, phir doosra, phir teesra.

> **Note:** Har clip ka total pata ho to shots ki zaroorat nahi rehti. Bas teen positions chunni hain jo kam se kam k door hon.

## Hal tak pahuncho

### Example 1: beech wala faisla karta hai

Scores 2, 7, 3, 6, 1 lo aur k = 1. Beech teesre shot par rakho. Baayein ka best 7 aur daayein ka best 6, total 16. Beech chauthe shot par: baayein 7, daayein 1, total 14. Pehla choice jeetta hai.

**Kyun ye example?** Ek shot wali clips me seedha dikhta hai ki beech wali clip ko baayein aur daayein se kya milta hai.

### Brute force

Bina overlap wale har teen starts try karo. 100000 shots par ye karib 10^14 choices hain, bahut slow.

### Optimal

Running sum se har clip ka total banao. Har place ke liye us tak ka best start rakho, aur strictly bade total par hi badlo. Us place se aage ka best start peeche se chalte hue rakho aur barabar total par bhi badlo, taaki sabse baayan jeete. Phir har beech wale start ke liye dono taraf ek step me dekho, aur jawab sirf strictly bade total par badlo.

## Code likho

Input padho, `bestThreeBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-three-best-blocks-of-s-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle sabse achhi ek clip chun lena. Wo un do clips ko rok sakti hai jo milkar zyada deti hain.

**Beech wala tay karo, to dono sides alag sawal ban jaate hain.**
