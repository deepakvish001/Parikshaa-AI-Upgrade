## Samasya

**Din bhar ladke ke saath chalo aur batao ki aam intezaar, dheema intezaar aur tray ka bharna kitna tha.**

```text
Input       Output
2           3 10 0.666667
4 2 10 5    5 9 0.833333
0 3 4 20
5 3 0 10
1 1 2 5 6
```

Trays 3, 14 aur 30 par 2, 1 aur 1 cup lekar nikalti hain; intezaar 0, 3, 10, 10 hain.

## Samasya samjho

- Ladka tabhi nikalta hai jab wo counter par ho.
- Sabr kab khatam hoga, ye sirf sabse purana cup tay karta hai.
- Nikalne wale second ka order bhi saath jaata hai agar jagah ho.

> **Note:** Bade models ke servers aise hi chalte hain. Wo kuch milliseconds tak requests jama karte hain, kyunki ek bhara group ek request se zyada mehnga nahi padta.

## Hal tak pahuncho

### Example 1: 3 cup ki tray

Patience 4, trip 10, orders 0, 1, 6, 7, 12 par. Teesra order 6 par aata hai, par pehle ka sabr 4 par khatam: 4 par do cup lekar niklo. Wapas 14 par. Tab tak 6, 7 aur 12 ruke hain, poori tray: 14 par niklo. Intezaar 4, 3, 8, 7, 2.

**Kyun ye example?** Pehli trip sabr se shuru hoti hai aur doosri ladke ke wapas aane se.

### Brute force

Har second se guzro. Das laakh seconds aur lambi queue mein zyada steps un palon par jaate hain jab kuch hota hi nahi.

### Optimal

Bacha hua sabse purana cup trip tay karta hai. Uska sabr ek second par khatam hota hai, aur tray tab bharti hai jab `cups - 1` jagah aage wala cup aata hai; pehle wala lo, par ladke ke wapas aane se pehle nahi. Binary search us second tak ke orders deta hai. Phir intezaar sort karo aur poore numbers mein upar round karke jagah padho.

## Code likho

Input padho, `tray_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ladka bahar ho tab bhi nayi tray bhej dena. Tab intezaar theek usi samay achha dikhta hai jab counter par sabse zyada bheed hai.

**Agle zaroori pal par koodo, agle second par nahi.**
