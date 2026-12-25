## Samasya

**Kaunsa interface har mess plan ko ek common bill deta hai aur saare bills jod bhi sakta hai?**

```text
Input   Output
2 40    1200
R 30    480
R 12    1680
```

Dono students regular hain, isliye dono default `bill` use karte hain. Pehla `30 * 40 = 1200` deta hai aur doosra `12 * 40 = 480`. Total `1680` hai.

## Samasya samjho

- Default rule har student se alag alag kam se kam `10` meals ka paisa leta hai.
- Scholar rule badal deta hai, isliye total mein scholar ka apna bill lagna chahiye.
- Total `MessPlan` naam par call hota hai, kisi object par nahi.

> **Note:** minimum scholar par kabhi nahi lagta.

## Hal tak pahuncho

### Example 1: dono plans wali chhoti list

Rate `20` lo, ek regular jisne `6` meals khaaye aur ek scholar jisne `6` khaaye. Regular default method chalata hai: `meals()` se `6` aata hai, jo `10` ban jaata hai, to bill `200` hai. Scholar apna method chalata hai aur `60` deta hai. Static method har object se uska bill poochta hai aur `260` lautaata hai.

**Kyun ye example?** utne hi meals se do alag bills bante hain, aur total dono ko maanta hai.

### Brute force

Bill ka code har class mein copy karo aur `main` mein loop likh kar bills jodo. Chal jaata hai, par minimum badle to kai jagah badalna padta hai.

### Optimal

Interface `default` shabd se method ko body de sakta hai. Wo body interface ke baaki methods call kar sakti hai, yahan `meals()`, chahe unhe har class likhti ho. Jise doosra rule chahiye wo class use override kar deti hai. Interface ke `static` method ka koi object nahi hota; wo array leta hai aur `p.bill(rate)` call karta hai, aur Java har `p` ke liye sahi version chunta hai.

## Code likho

Ek `MessPlan` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: static method ke andar total ko `meals * rate` se nikalna, jisse scholar ka rule chhoot jaata hai.

**Common rule `default` method mein rakho aur khaas classes ko override karne do.**
