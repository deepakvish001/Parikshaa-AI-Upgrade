## Samasya

**Show wali shaamein chuno jinse sabse zyada paisa aaye aur heat kabhi k ke paar na jaye.**

```text
Input     Output
4 2       17
5 4 9 3
```

Limit 2 me show, chhutti, show, show se heat 1, 0, 1, 2 rehti hai aur 17 milta hai.

## Samasya samjho

- Show heat me 1 jodta hai, chhutti 2 ghatati hai.
- Heat 0 se neeche nahi jaati.
- Show tabhi ho sakta hai jab heat `k` se kam ho.

> **Note:** Beeti shaamon ka asar sirf heat se hota hai, aur heat ki zyada se zyada 101 values hain.

## Hal tak pahuncho

### Example 1: limit 1 aur teen shaamein

pay 4, 10, 5 aur k = 1 lo. Show se heat 1 ho jaati hai, to agli shaam chhutti. Ya to 4 aur 5 lekar 9, ya sirf 10. Jawab 10 hai.

**Kyun ye example?** Isse dikhta hai ki pehli shaam lena behtar shaam ko rok sakta hai.

### Brute force

Har shaam show ya chhutti try karo. 5000 shaamon me 2^5000 plan hain.

### Optimal

`best[h]` rakho, yaani heat `h` ke saath ab tak ka sabse zyada paisa. Har shaam har level ki do chaal hain: chhutti se `max(0, h − 2)`, ya show se `h + 1` aur paisa jud jaata hai. Purani table se nayi banao. Aakhri shaam ke baad sabse badi entry jawab hai.

## Code likho

Input padho, `maxEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:projector-heat-and-evening-sho-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: ye sochna ki ek chhutti se projector poora thanda ho jaata hai. Wo sirf 2 ghatati hai.

**Jab poora itihaas ek chhote number me simat jaye, to usi number ko state banao.**
