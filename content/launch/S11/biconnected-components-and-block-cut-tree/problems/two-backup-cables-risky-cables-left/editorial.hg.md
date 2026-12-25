## Samasya

**Do extra cables ke har plan ke liye wo original cables gino jinke akele katne se network ab bhi tootta hai.**

```text
Input     Output
7 7 4     0
1 2       0
2 3       4
3 1       2
3 4
4 5
5 6
5 7
1 6 4 7
1 6 6 7
1 2 3 3
4 1 5 4
```

Plan 1 do paths se chaaron risky cables cover karta hai, jo 4-5 share karte hain. Wo shared cable wapas na jodo to -1 aata.

## Samasya samjho

- Har plan original cables se dobara shuru hota hai.
- Twin cables kabhi risky nahi.
- Box se usi box tak backup kuch nahi karti.

> **Note:** Nayi cables khud nahi gini jaati.

## Hal tak pahuncho

### Example 1: boxes ki seedhi line

Boxes 1 se 5 ek line me lo, 4 risky cables. Ek plan 1-3 aur 2-4 jodta hai. Pehle path me cables 1-2 aur 2-3 hain, doosre me 2-3 aur 3-4. Dono 2-3 share karte hain, to union me 3 cables hain aur 1 risky bachti hai.

**Kyun ye example?** Dono paths overlap karte hain, aur ginti ka mushkil hissa yahi hai.

### Brute force

Har plan me har cable ko baari baari kaato aur network search karo. Ye karib 20000 guna 30000 searches hain, bilkul nahi chalega.

### Optimal

Ek DFS bridges dhoondh leta hai. Safe groups ko points me dabao to bridges ek tree banate hain. Nayi cable `a-b` a se b ke tree path ke har bridge se guzarta loop banati hai, to wo safe ho jaate hain. Tree banane ki bhi zaroorat nahi: doori DFS-tree path par bridges ki ginti hai, jo lowest common ancestor se milti hai. Do path lengths `d1` aur `d2` hon to do tree paths ka common hissa `d1 + d2 - min(d(a,c) + d(b,d), d(a,d) + d(b,c))` ka aadha hai, ya 0 agar ye negative ho. Jawab bridges minus `d1` minus `d2` plus common hissa.

## Code likho

Input padho, `stillRisky` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-backup-cables-risky-cables-run]]

Time complexity O((n + m) + q log n) hai aur extra space O(n + m) hai.

Aam galti: parent cable ki jagah parent box skip karna, jisse twin cables risky lagti hain.

**Nayi edges tree paths ke bridges khatam karti hain, to paths ka union gino.**
