## Samasya

**Har aane wale vehicle ko sabse sahi khaali spot do aur jaane par spot khaali karo.**

```text
Input   Output
3 6     1
1 2 3   2
1 7 1   3
1 8 1   2
1 9 3   2
2 8     -1
1 5 2
1 6 1
```

Pehli bike ko bike spot 1 milta hai. Doosri bike ko wo bhara milta hai, to car spot 2 leti hai. Spot 3 ambulance ko jaata hai.

## Samasya samjho

- Vehicle apne size ke ya bade spot me aata hai.
- Pehle size dekha jaata hai, phir spot number.
- Jo vehicle andar nahi hai uske jaane se kuch nahi badalta aur `-1` print hota hai.

> **Note:** Jis vehicle ko lauta diya gaya wo parked nahi hai, to baad me uske jaane par `-1` aata hai.

## Hal tak pahuncho

### Example 1: khaali hua spot wapas aata hai

4 car spots lo. Car 1 aur 2 spots 1 aur 2 lete hain. Car 1 jaati hai, to spot 1 phir khaali. Car 3 spot 1 leti hai, spot 3 nahi. Phir car 4 spot 3 leti hai.

**Kyun ye example?** Khaali hua number bade numbers se aage aana chahiye, isliye saadi queue kaafi nahi.

### Brute force

Har arrival par saare spots dekho aur sabse achha rakho. 100000 spots aur 100000 events par ye karib 10 billion steps hai.

### Optimal

Sirf do cheezein matter karti hain: size, aur us size me sabse chhota number. To har size ke khaali numbers ka ek min-heap rakho. Arrival par pehle size `s`, phir bade sizes dekho, aur pehle non-empty heap se pop karo. Har vehicle ka spot yaad rakho. Jaane par spot uske size ke heap me wapas daalo aur vehicle ko bhool jao.

## Code likho

Input padho, `parking` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-parking-smallest-fit-s-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: vehicle ko map se na hataana, jisse wo do baar ja sakta hai aur ek spot do vehicles ko mil jaata hai.

**Har category ka ek ordered pool sabse sahi khaali cheez jaldi deta hai.**
