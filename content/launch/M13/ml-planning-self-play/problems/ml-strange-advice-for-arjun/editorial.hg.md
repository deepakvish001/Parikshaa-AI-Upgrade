## Samasya

**Tree ke andar games khelne wali search ko theek karo, taaki har player apne bhale ke liye chune.**

```text
Input          Output
1              4 5
6 9 0.5        2 0.111111
-1 0 0 1 1 2
0 1 1 0 0 0
0 1 1 1 -1 0
```

Chaal 1 tabhi tak jeet lagti hai jab tak jagah 4 ko andekha karo. Jaise hi Divya achha jawab de sakti hai, jagah 1 peeche reh jaati hai aur jagah 2 batayi jaati hai.

## Samasya samjho

- Sums hamesha Arjun ki taraf se rakhe jaate hain.
- Chunne wala wo player hai jo abhi wali jagah par hai, bachche wali jagah ka player nahi.
- Visit dono players ke liye ek jaisa gina jaata hai, isliye ginti ka koi sign nahi.

> **Note:** Ye galti achhe se chhupti hai. Program chalta hai, ginti theek judti hai, aur kamzor rival se wo jeet bhi jaata hai.

## Hal tak pahuncho

### Example 1: ek chaal, do jawab

Arjun ki chaal Divya tak jaati hai, jiske paas jawab a (Arjun jeete) aur b (Divya jeete) hain. Ek ek visit ke baad means 1 aur -1 hain. Tooti hui walk phir a par jaati hai aur pakki jeet batati hai. Theek ki hui walk Divya ke liye -1 aur 1 padhti hai, b par jaati hai, aur chaal har play ke saath buri hoti jaati hai.

**Kyun ye example?** Do jawab se hi dikh jaata hai ki program rival ko hoshiyaar maanta hai ya meherbaan.

### Brute force

Har play likh lo aur list se dobara gino. Numbers sahi aate hain aur check ke kaam ke hain, par 20,000 plays mein list par bahut zyada chakkar lagte hain.

### Optimal

Har jagah ke liye `N` aur `W` rakho. Walk mein mean ko 1 se guna karo jab abhi wali jagah ka `who` Arjun ho aur -1 se jab Divya ho, phir curiosity wala hissa jodo. Wapas jaana waisa hi rehta hai. Ant mein average ko jagah `0` ke player ke liye isi tarah palto.

## Code likho

Input padho, `think` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(plays * depth * width) hai aur extra space O(n) hai.

Aam galti: Har kadam neeche sign palatna. Token pakadne ke baad wahi player do baar chalta hai, aur wahan se aage har sign galat ho jaata hai.

**Do numbers compare karne se pehle poochho ki bada wala kiske liye achha hai.**
