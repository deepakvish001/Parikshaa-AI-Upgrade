## Samasya

**Batao ki cables ek tree banate hain ya nahi, aur nahi to dono me se kaunsa rule toot-ta hai.**

```text
Input   Output
5 4     TREE
1 2
1 3
3 4
3 5
```

Chaar cables 1-2, 1-3, 3-4 aur 3-5 paanchon rooms tak pahunchte hain. Koi bhi cable aise do rooms nahi jodta jo pehle se connected the, to loop nahi hai.

## Samasya samjho

- Cable dono taraf chalta hai, to `u v` aur `v u` ek hi link hai.
- Ek hi jodi ke beech do cables loop hain.
- Bina cable ka ek room pehle se tree hai.

> **Note:** Dono rules ek saath bhi toot sakte hain. Isiliye jawab me chaar words hain aur jawab dene se pehle saare cables dekhne padte hain.

## Hal tak pahuncho

### Example 1: ek loop aur ek akela room

4 rooms lo aur cables 1-2, 2-4, 4-1. Pehle do cables rooms 1, 2 aur 4 ko jodte hain. Teesra aise do rooms jodta hai jo pehle se saath hain, to loop hai. Room 3 ab bhi akela hai, to jawab `BOTH` hai.

**Kyun ye example?** 4 rooms ke liye theek 3 cables hain, jo tree wali ginti hai, phir bhi dono rules toot-te hain.

### Brute force

Har room ko label do aur cables par chhota label tab tak copy karo jab tak kuch na badle. Alag labels ki ginti groups ki ginti hai. Itne groups wale forest me `n` minus groups cables hote hain, to koi bhi extra cable matlab loop. Lambi chain me bahut rounds lagte hain, limits par karib 3 billion steps.

### Optimal

Har room ka ek leader rakho. Har cable ke liye dono siron ke leaders dhoondho. Same hon to dono rooms pehle se connected the, to yaad rakho ki loop hai. Nahi to ek leader ko doosre par point karo aur group ki ginti ghatao. Aakhir me loop ka nishaan aur group ki ginti word bata dete hain. Dhoondhte waqt raasta chhota karne se har find bahut fast rehta hai.

## Code likho

Input padho, `checkWiring` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-cables-one-tree-run]]

Time complexity O((n + m) · α(n)) hai aur extra space O(n) hai.

Aam galti: sirf `m == n - 1` se faisla karna. Ek kone me loop aur doosre me akela room bhi yahi ginti dete hain.

**Tree connected hota hai aur usme loop nahi hota, aur dono check karne padte hain.**
