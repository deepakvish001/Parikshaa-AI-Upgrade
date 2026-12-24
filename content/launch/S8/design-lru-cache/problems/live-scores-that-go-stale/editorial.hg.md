## Samasya

**Size limit aur life wale live scores rakho, aur read aur count ka jawab do.**

```text
Input      Output
2 10 8     50
S 0 1 50   -1
S 2 2 60   1
R 5 1      -1
S 6 3 70   0
R 7 2
C 10
R 10 1
C 16
```

Match 1 aur 2 save hote hain aur 1 padha jaata hai. Match 3 save karte waqt app bhara hai, to match 2 hatta hai. Time 10 par match 1 stale hai, to ek score bachta hai, aur time 16 par ek bhi nahi.

## Samasya samjho

- Stale scores sabse pehle jaate hain, har call ki shuruaat me.
- Sabse der se unused score tabhi hatta hai jab bhare app me naya match aaye.
- Read use ko taaza karta hai, life ko nahi.

> **Note:** Time 0 par life 10 se save hua score time 10 par chala jaata hai, 11 par nahi.

## Hal tak pahuncho

### Example 1: bharne se pehle stale

2 jagah aur life 3 lo, time 0 par match 1 aur time 2 par match 2 save karo. Time 3 par match 3 save karo. Match 1 stale hai aur hatta hai, to match 2 rehta hai.

**Kyun ye example?** Isse dikhta hai ki zinda score hatane se pehle stale hatte hain.

### Brute force

Ek list rakho aur har call par poori chalo. 20000 scores aur 20000 calls par ye karodon steps hain.

### Optimal

Ek map aur do chains rakho: ek use ke kram me, ek save ke kram me. Sabki life barabar hai, to save wali chain hi stale hone ka kram hai. Call ki shuruaat me uske aage se stale nikalo. Bhare app me naya match aaye to use wali chain ke aage se nikalo. Har removal score ko dono chains se hatata hai, aur har score ek hi baar hatta hai.

## Code likho

Ek `LiveScores` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:live-scores-that-go-stale-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: read se save ka kram badalna, ya sirf pooche gaye match ka stale hona jaanchna.

**Do alag kram ke liye do chains chahiye.**
