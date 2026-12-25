## Samasya

**Har sawaal ke liye batao ki turns l se r ke baad point kahan jaata hai.**

```text
Input       Output
4 2         1 -3 2
XYzX        -3 1 -2
1 1 1 2 3
1 4 1 2 3
```

Stretch 1..1 akela turn X hai, jo (1, -3, 2) deta hai. Stretch 1..4 (-3, 1, -2) par khatam hota hai.

## Samasya samjho

- Axes godown me fixed rehte hain.
- Turns string ke kram me lagte hain.
- Har sawaal naye crate se shuru hota hai.

> **Note:** Quarter turn sirf coordinates ki jagah aur sign badalta hai, to numbers kabhi bade nahi hote.

## Hal tak pahuncho

### Example 1: do turns, do kram

Point (1, 0, 0) lo. X use (1, 0, 0) par hi rakhta hai aur phir Y use (0, 0, -1) par bhejta hai. Ulte kram me Y (0, 0, -1) deta hai aur phir X (0, 1, 0).

**Kyun ye example?** Wahi do letters do alag jagah dete hain.

### Brute force

Har sawaal ke liye stretch ke letters dobara chalao. Ye 2·10^9 turns tak hai.

### Optimal

P[i], pehle i letters ka juda turn, teen axis arrows ki images ke roop me rakho. Har image ko agle letter se ghumane par P[i+1] milta hai. Turns l..r = P[l-1] ka inverse, uske baad P[r]. Images lambai 1 wale perpendicular arrows hain, to inverse teen dot products se milta hai. Har sawaal O(1).

## Code likho

Input padho, `finalSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-crate-turns-between-step-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: har axis ke turns ginna, ya apply ke baad undo karna.

**Jo cheezein commute nahi karti, unme bhi prefix products chalte hain, bas undo sahi taraf se karo.**
