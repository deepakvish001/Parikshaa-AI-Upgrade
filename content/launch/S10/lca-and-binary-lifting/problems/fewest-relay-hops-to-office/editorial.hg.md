## Samasya

**Har request ke liye u se v tak upar sabse kam radio sends gino.**

```text
Input         Output
6 4           2
1 2 3 4 5     1
0 0 0 3 1 2   2
6 1           2
6 4
6 3
5 1
```

Doosre sample me pole 3 seedha pole 1 tak pahunchta hai. Pole 4 sirf pole 2 tak pahunch sakta hai, jo bhej nahi sakta, to jawab -1 hai.

## Samasya samjho

- Send sirf upar jaata hai, range ke andar kisi bhi pole tak.
- `v` hamesha `u` se office ke raaste par hai.
- `u` aur `v` same hon to 0 sends.

> **Note:** Range ke kisi bhi pole ko bhej sakte hain, sirf sabse door wale ko nahi, isliye message v par rok sakte hain.

## Hal tak pahuncho

### Example 1: beech me strong radio

Line 1 se 6 lo, poles 1 se 6 ki ranges 0, 0, 0, 4, 1, 2. Pole 6 se message poles 5 aur 4 tak pahunch sakta hai. Pole 4 ki range 4 hai, to usse pole 1 range me hai. Do sends.

**Kyun ye example?** Sabse door dikhne wala pole hamesha kaam ka nahi; sabse upar pahunchne wala radio kaam ka hai.

### Brute force

Har request ke liye route par layer by layer search karo. 40000 poles ka route aur 30000 requests bahut slow hai.

### Optimal

Kuch sends ke baad message u se kisi sabse upar wale pole H tak kahin bhi ho sakta hai. Agla sabse upar pole wahi hai jahan is hisse ka koi radio pahunch sake, to wo radio lo jiska top sabse upar hai. Chune hue pole se hisse ka naya bhaag uski apni range me hota hai, isliye agli choice sirf chune pole par depend karti hai. Har pole ki ye choice range par minimum table se nikaalo. Phir choices ko double karo aur gino ki v tak pahunchne me kitni chahiye. Choice pehle hi aage badhna band kar de to -1 print karo.

## Code likho

Input padho, `fewestHops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-relay-hops-to-office-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: hamesha range ke sabse door wale pole ko bhejna.

**Jump wale sawaalon me sabse upar reachable point rakho aur greedy choice ko double karo.**
