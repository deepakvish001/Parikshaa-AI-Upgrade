## Samasya

**Tags ek-ek karke lagao aur har ek ka level batao, repeat ke liye 0.**

```text
Input            Output
5                1 2 2 3 0
50 30 70 40 30
```

50 level 1 par, 30 aur 70 level 2 par, 40 level 3 par, aur doosra 30 repeat hai.

## Samasya samjho

- Aane ka kram plot ka shape tay karta hai.
- Naya paudha kisi purane ko nahi hilata.
- Repeat neeche jaate hue apne judwa se milta hai.

> **Note:** Kisi tag ka lagne wala raasta wahi hai jo baad me use dhoondhega.

## Hal tak pahuncho

### Example 1: pehle ek taraf, phir doosri

20, 10, 15, 20 lagao. 20 level 1 hai. 10 left me, level 2. 15 pehle 20 ke left, phir 10 ke right, level 3. Aakhri 20 upar hi mil jaata hai, to 0.

**Kyun ye example?** Isme raaste me mod bhi hai aur repeat bhi.

### Brute force

Har naye tag ke liye saare lage tags me sabse paas wala chhota aur bada dhoondho aur dono me se neeche wala level lo. Ye n^2 kaam hai.

### Optimal

Har paudhe ka left aur right link rakho. Pehle se level 1 ke saath shuru karo. Jab tak tags alag hain, ek taraf chuno aur level me 1 jodo. Wo taraf khaali ho to naya paudha jod kar ruko. Tags mil jaayein to level 0.

## Code likho

Input padho, `plantLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nursery-sapling-planting-level-run]]

Time complexity O(n · h), h is the height of the plot hai aur extra space O(n) hai.

Aam galti: same tag check na karna, jisse repeat ek taraf lag jaata hai aur use level mil jaata hai.

**Insert ek search hai jo khaali jagah par khatam hoti hai.**
