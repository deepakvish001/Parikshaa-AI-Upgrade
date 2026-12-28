## Samasya

**Abhi ke pal ki keemat nikalo jab Zoya, rival aur dice kisi kram mein tay karte hain, aur Zoya ki agli jagah batao.**

```text
Input             Output
1                 3.000000 2
7
-1 0 0 1 1 4 4
1 3 0 0 2 0 0
0 0 0 2 4 0 0
0 0 3 10 0 -2 7
```

Dice wali shaakh mein 10 hai, par chhe mein se chaar faces rival tak le jaate hain, jo -2 chunta hai. Uski keemat 2 hai, isliye pakka 3 behtar hai.

## Samasya samjho

- Rival ki jagah neeche ki sabse chhoti keemat leti hai, mean nahi.
- Weights ko unke apne jod se baanta jaata hai, wo jo bhi ho.
- Pehla chunaav kisi aur ka ho to jagah `-1` hai.

> **Note:** Dice kuch nahi chahta. Use rival maano to Zoya zaroorat se zyada darti hai, aur dost maano to laaparwah ho jaati hai.

## Hal tak pahuncho

### Example 1: do tokens ka chhota game

Token A dice tak le jaata hai, weights 1 aur 1, ant 6 aur -2. Token B rival tak le jaata hai, ant 1 aur 5. A ki keemat (6 - 2) / 2 = 2 hai aur B ki 1. Zoya A chalati hai aur 2 ki ummeed rakhti hai.

**Kyun ye example?** Dono tokens ka ek achha aur ek bura ant hai; farq sirf is baat se padta hai ki tay kaun karta hai.

### Brute force

Jagah 0 ki keemat poochho aur har sawaal par bachche dhoondhne ke liye saari jagahein dekho. 40,000 jagahon ki chain par ye 1.6 billion baar dekhna hai, aur calls bahut gehri ho jaati hain.

### Optimal

Ek jagah ko sirf apne theek neeche ki keematein chahiye, aur unke number bade hain. Isliye aakhri jagah se pehli tak chalo. Ant apne points leta hai. Dice wali jagah apne sum ko weights se baantti hai. Phir jagah apni keemat parent ko deti hai, jo apna maximum, minimum ya sum badalta hai. Ant mein `0` ke neeche ki jagahon ko thodi si chhoot ke saath compare karo.

## Code likho

Input padho, `best_turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Maximum ko 0 se shuru karna. Jab har chaal mein points jaate hain, to 0 aisa vaada hai jo koi nibha nahi sakta.

**Anton se upar ki taraf chalo, aur har jagah poochho ki yahan tay kaun karta hai.**
