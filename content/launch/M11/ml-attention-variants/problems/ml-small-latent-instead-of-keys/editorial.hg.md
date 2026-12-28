## Samasya

**Attention queries ka jawab do jab har word ki sirf ek chhoti row rakhi hai aur lambi keys aur values do matrices se banti hain.**

```text
Input         Output
1             22.669564
3 2 1 1 1 2   15.000000
1 0
0 1
1 1
0
1
10
20
1
0
3 2
```

Chhoti rows se keys 0, 1, 1 aur values 10, 20, 30 banti hain; teen words sunne par 22.669564 milta hai, aur zero query do words par unka mean 15 deti hai.

## Samasya samjho

- Ek chhoti row saare heads ke kaam aati hai; dono matrices mein har head ke apne columns hain.
- `seen` upar neeche ho sakta hai, isliye har query store ko apne liye kaatti hai.
- Score `d` ke root se divide hota hai, jo head ki key ka size hai, `r` ke root se nahi.

> **Note:** Store chhota hota hai, aur likhte waqt lambi rows wapas nahi banani padti.

## Hal tak pahuncho

### Example 1: ek head, ek word

Chhoti row (2, 1) lo, aur `WK` jiski rows (1, 0, 3) aur (4, 5, 6) hain. Lambi key (6, 5, 12) hai. Query (1, 2, 1) ke saath score 6 + 10 + 12 = 28 hai. Doosra raasta: query `WK` ki do rows ke saath 4 aur 20 deti hai, aur 2 · 4 + 1 · 20 = 28.

**Kyun ye example?** Dono raaste 28 dete hain, par doosra lambi key kabhi nahi banata.

### Brute force

Har query ke liye saari keys aur values poori banao. 20,000 words aur key mein 1,024 numbers par ye 20 million se zyada numbers hain, sirf keys ke liye 164 MB.

### Optimal

Score teen cheezon ka product hai, isliye kram hum chun sakte hain. Head $h$ ki query ko us head ke `WK` columns se multiply karo: `r` numbers. Unka score pehli `seen[j]` chhoti rows ke saath nikaalo aur softmax lo. Values bhi chhoti rows mein linear hain, isliye pehle weights se chhoti rows milao, aur us ek mili hui row ko head ke `WV` columns se multiply karo.

## Code likho

Input padho, `latent_answers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · H · r · (n + d + e)) hai aur extra space O(H · n) hai.

Aam galti: Matrices ko galat axis kram mein kaatna. Shape `(r, H, d)` har head ke `d` columns saath rakhta hai; `(r, d, H)` unhe mila deta hai.

**Badi table chhoti tables ka product ho, to bada kadam us taraf le jao jahan rows kam hain.**
