## Samasya

**Ek chhoti queue rakho jisme zaroori requests pehle hoti hain aur kam zaroori pehle chhooti hain.**

```text
Input               Output
8                   kept all
2 10                kept all
add 0 report 5      dropped report
add 1 bill 3        dropped visit
add 2 ambulance 1   doing ambulance
add 3 visit 3       doing bill
take 4              idle
take 5
take 6
```

`ambulance`, `report` ko baahar kar deti hai, jo 3 me sabse kam zaroori hai. `visit`, `bill` se zyada zaroori nahi hai aur baad me aayi, isliye wo khud lauta di jaati hai.

## Samasya samjho

- Server ek had tak hi kaam kar sakta hai. Zyada aaye to kuch khona hi hai; chunna sirf ye hai ki kya.
- Lambi queue kisi ko nahi bachati: jawab tab aata hai jab insaan jaa chuka hota hai.
- Chhodna turant aur imaandaar jawab hai. App usi samay bata sakta hai ki baad me try karein.

> **Note:** Jo khud chale gaye wo chhode hue nahi hain. Wo jagah nahi lete, isliye ginne se pehle unhe hataana hai.

## Hal tak pahuncho

### Example 1: khaali jagah jo bhari dikhti hai

`size` 2 aur `patience` 5 lo. Level 1 ki `x` 0 par aati hai aur level 3 ki `y` 4 par. 6 par level 4 ki `z` aati hai. `x` 6 intezaar karke jaa chuki hai, isliye andar sirf `y` hai aur `z` andar jaati hai. 9 par `y` ne 5 intezaar kiya hai aur abhi hai: `take` use lautata hai.

**Kyun ye example?** Agar `x` ab bhi gini jaati, to `z` us request ke liye chhoot jaati jiska koi intezaar nahi kar raha.

### Brute force

Saadi list rakho aur har call par sort karo. 500 jagah aur 2000 calls par ye bhi jaldi hai, par sirf 2 sire dhoondhne ke liye poora kram phir banata hai.

### Optimal

Har level ko apni line do. Aane wale peeche judte hain, isliye har line me sabse aage sabse purani hai. Purani requests aage se jaati hain. `take` sabse zaroori line par jaata hai jisme koi ho, aur uska aage wala leta hai. Chhodna ho to sabse kam zaroori line ka peeche wala. Chunne se pehle nayi request ko andar rakho: tab us par bhi wahi niyam lagta hai jo sab par.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, spread over all calls, for the 5 levels hai aur extra space O(size) hai.

Aam galti: Queue bhari ho to darwaze par hi mana kar dena. Ye sabse aasaan code hai, aur jab tak saari requests barabar hain tab tak chalta hai. Bure din me ye reports ko andar rakhta hai aur ambulance ko lauta deta hai.

**Jab kuch khona hi ho, to use jaane do jo sabse kam zaroori hai aur jisne sabse kam intezaar kiya hai.**
