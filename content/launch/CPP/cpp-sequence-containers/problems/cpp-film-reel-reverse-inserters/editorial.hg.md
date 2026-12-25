## Samasya

**Poore clip ko reel ke front, back ya title ke peeche kaise rakhein, aur reel ko end se kaise padhein?**

```text
Input    Output
4        11 10 3 2
2 10 2   7 330082910
1 1 3
3 7 2
4 4
```

Pehle clip se reel 10, 11 banti hai. Front clip ke baad 1, 2, 3, 10, 11. Clip 7, 8 title 1 ke peeche jaata hai. End se padhne par aakhri chaar frames 11, 10, 3, 2 hain.

## Samasya samjho

- Clip reel mein hamesha apna order rakhta hai.
- Aakhri frames sabse aakhri wale se peeche ki taraf print hote hain.
- Check number badal jaata hai agar koi do alag frames jagah badlein.

> **Note:** title wo pehla frame hai jo clip aane ke waqt hai.

## Hal tak pahuncho

### Example 1: title ke peeche ek clip

Reel 4, 9 aur clip 6, 7 lo. Title ke peeche se 4, 6, 7, 9 banta hai. Wahi clip front par 6, 7, 4, 6, 7, 9 banata. End se aakhri do frames padhne par pehle 9 aur phir 7 milta hai.

**Kyun ye example?** isse dono jagah dikhti hain jahan order bigad sakta hai: clip aur padhne ki disha.

### Brute force

Har clip ke liye nayi reel banao: pehle ek hissa, phir clip, phir baaki. Sahi hai, par das lakh frames ki reel aur bees hazaar clips mein arbon numbers copy hote hain.

### Optimal

`deque` dono ends par baaki ko hilaye bina frames jodti hai. `copy` ko likhne ki jagah chahiye, aur insert iterator har write ko insertion bana deta hai. `back_inserter` order mein jodta hai. `front_inserter` har frame ko pichhle se aage daalta hai, to use clip `rbegin()` se `rend()` tak do. `inserter(reel, reel.begin() + 1)` title ke peeche order rakhta hai. Aakhri frames ke liye `rbegin()` se `rbegin() + take` tak ka vector banao, jahan `take` size se zyaada na ho.

## Code likho

Input padho, `addFront` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total frames) hai aur extra space O(total frames) hai.

Aam galti: clip ke `begin()` aur `end()` ke saath `front_inserter` lagana, jisse clip ulta lag jaata hai.

**Wahi iterator chuno jo tumhari jagah par likhe, aur dekho ki wo order ko kis taraf chhodta hai.**
