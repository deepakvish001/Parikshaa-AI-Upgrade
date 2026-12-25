## Samasya

**Sabse kam hauls batao jinse crawler har minute hit levels se bacha rahe.**

```text
Input     Output
4 4 2     1
3 1 2 3
2 1 2
2 2 4
1 3
```

Minute 1 par levels 1, 2 aur 3 sab par dhaar hai, to level 4 par haul zaroori hai. Uske baad levels 4, 3 aur 2 par free chalna kaafi hai.

## Samasya samjho

- Dhaar sirf apne minute par matter karti hai.
- Haul kisi bhi level par khatam ho sakta hai, lekin wo level us minute par sookha hona chahiye.
- Jawab `-1` tabhi hai jab ek minute har level par dhaar maarta hai.

> **Note:** Levels ek billion tak hain, to levels par array banana mumkin nahi.

## Hal tak pahuncho

### Example 1: paanch levels

5 levels lo, start 3. Minute 1 par level 3 par dhaar hai, to levels 2 aur 4 ka kharcha 0 hauls hai. Minute 2 par levels 1 se 4 par dhaar hai. Level 5 level 4 se ek step par hai, to wo abhi bhi 0 ka hai. Minute 3 par levels 4 aur 5 par dhaar hai: koi free level nahi bacha. Ek haul levels 1, 2 aur 3 khol deta hai.

**Kyun ye example?** Isme set ke do hisse bante hain, wo ek taraf jaata hai aur phir naya shuru hota hai.

### Brute force

Har level aur minute ke hauls rakho. Ek billion levels aur 100000 minutes me ye mumkin nahi.

### Optimal

Agar best level ka kharcha `h` hai, to ek haul se kisi bhi sookhe level par ja sakte ho, isliye saari values `h` ya `h + 1` hain. Sirf `h` wale levels rakho, unke beech ke gaps ke roop me. Gap har minute kam se kam ek level khota hai, aur gaps me levels sirf hits se judte hain. To saare minutes ka kaam karib hits ki ginti jitna hai, plus deewaron ke do gaps. Jab ek gap poora kuan dhak le, ek haul jodo aur is minute ke sookhe levels lo.

## Code likho

Input padho, `fewestHauls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:well-crawler-water-jets-run]]

Time complexity O(t + S log S), S is the number of all hits hai aur extra space O(S) hai.

Aam galti: do chhoote hue gaps ko alag rakhna. Wo beech me se ghatenge, jahan koi achha level nahi hai.

**Jab ek step se sab jagah pahunch sako, to sirf best value aur uska set matter karta hai.**
