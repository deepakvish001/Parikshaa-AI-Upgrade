## Samasya

**Gino ki har second me kitne lamp jalte hain aur kitne kamre andhere rehte hain.**

```text
Input   Output
8 6 2   2 3 1 1
1 5     1
1 2
1 3
5 4
2 6
4 3
6 7
```

Do lamp shuru me jalte hain. Unke padosi 2, 3 aur 4 second 1 par jalte hain, kamra 6 second 2 par aur kamra 7 second 3 par. Kamra 8 andhera rehta hai.

## Samasya samjho

- Saare chune kamre ek hi pal, second 0 par, jalte hain.
- Kamra ek hi baar jalta hai, chahe kai padosi roshan hon.
- Jin kamron ka kisi chune kamre tak raasta nahi, wo hamesha andhere rehte hain.

> **Note:** Second 0 ka count bas `k` hai. List us aakhri second par rukti hai jisme kuch jalta hai.

## Hal tak pahuncho

### Example 1: kamron ka ek ring

4 kamron ka ring lo aur kamra 1 jalao. Kamre 2 aur 4 second 1 par jalte hain. Kamre 3 ke do roshan padosi hain, par wo ek hi baar, second 2 par, jalta hai. Counts 1 2 1 hain.

**Kyun ye example?** Ring me ek kamre ko do padosi jalane ki koshish karte hain.

### Brute force

Har second saare raaste dekho aur andhere sire jalao. Lambi line me 50000 seconds lagte hain, har ek me 60000 raaste.

### Optimal

Saare chune kamre queue me daalo aur mark karo. Queue ko ek level karke process karo: level ka size us second ka jawab hai. Kamra daalte hi mark karo, taaki koi kamra do baar na aaye. Aakhir me jo mark nahi hue wo andhere hain.

## Code likho

Input padho, `lampsPerSecond` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:museum-lamps-how-many-each-sec-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: kamre ko queue se nikaalte waqt hi mark karna. Tab do padosi use do baar daal dete hain aur counts badh jaate hain.

**Kai sources bas ek bada pehla level hain.**
