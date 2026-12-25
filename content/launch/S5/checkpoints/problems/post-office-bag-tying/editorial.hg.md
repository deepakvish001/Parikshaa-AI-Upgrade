## Samasya

**Daak ke thailon ke dher ko simulate karo aur jo bacha wo print karo.**

```text
Input     Output
4         2
2 1 1 5   3 5
```

Thaile 2 aur 1 rakhe jaate hain. Agla 1 match karta hai, to 2 banta hai, jo neeche wale 2 se match karke 3 banata hai. Phir 5 upar aata hai, to dher 3 5 hai.

## Samasya samjho

- Dher neeche se upar tak likha jaata hai.
- Bandhe hue thaile ka grade apne dono hisson se ek zyada hota hai.
- Ek thaila aane par kai baar bandhna pad sakta hai.

> **Note:** Sirf dher ka top badalta hai, isliye neeche kuch pehle dekhne ki zarurat nahi.

## Hal tak pahuncho

### Example 1: ek chain reaction

Thaile 4, 3, 3 lo. Dher 4 hai, phir 4 3. Aakhri 3 top se match karta hai, to 4 banta hai. Ab wo neeche wale se match karta hai, to 5. Dher me sirf 5 bacha.

**Kyun ye example?** Ek thaile se do baar bandhna hota hai, isse pata chalta hai ki ek check kaafi nahi.

### Brute force

Ek list rakho aur har thaile ke baad upar ka joda baandh kar list ki copy banao. 100000 thailon ki list baar-baar copy karne me karib n^2 steps lagte hain.

### Optimal

Dher ko stack maano. Aane wale grade ko ek variable me rakho. Jab tak stack khaali nahi aur top is grade ke barabar hai, top pop karo aur grade me 1 jodo. Phir grade push karo. Har thaila ek baar push aur zyada se zyada ek baar pop hota hai, to kul kaam linear hai, chahe ek thaile se bahut saare bandh jayein.

## Code likho

Input padho, `tieBags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-office-bag-tying-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `while` ki jagah `if` likhna, jo pehle bandhne ke baad ruk jaata hai aur barabar grade paas-paas chhod deta hai.

**Jab sirf sabse naye item hi mil sakte hain, to stack lo aur milate raho.**
