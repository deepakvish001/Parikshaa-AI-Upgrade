## Samasya

**Convex khet ke wo diagonals gino jinke dono hisson ka double area kam se kam m ho.**

```text
Input   Output
4 16    2
0 0
4 0
4 4
0 4
```

Square ke area ka double 32 hai. Diagonal 16 aur 16 deta hai, jo m = 16 tak pahunchta hai. To dono diagonals gine jaate hain.

## Samasya samjho

- Padosi patthar side banate hain, medh nahi.
- `m` ko double area se milaate hain, to aadhe number nahi aate.
- Patthar clockwise ya anticlockwise kisi bhi kram me aa sakte hain.

> **Note:** Chhota hissa faisla karta hai, aur dono taraf jaanchna `m ≤ part ≤ whole - m` jaisa hi hai.

## Hal tak pahuncho

### Example 1: ek convex pentagon, ek patthar se

Maano double area 30 hai aur patthar 1 se patthar 3 wale diagonal ka hissa 8, patthar 4 wale ka 21 hai. m = 9 par hissa 9 se 21 ke beech hona chahiye. Sirf patthar 4 wala diagonal sahi hai.

**Kyun ye example?** Isme dono limits dikhti hain: ek hissa bahut chhota hai aur ek bilkul fit.

### Brute force

Har pair ke liye dono areas shoelace se dobara nikalo. 30000 pattharon me karib 45 crore pairs hain, aur har sum lamba hai.

### Optimal

Anticlockwise chalo (total negative ho to ulta karo). Patthar 1 se triangles jodkar prefix values banao. Patthar i se j tak ka hissa `pre[j] - pre[i] + cross(Pj - P1, Pi - P1)` hai. Convex polygon me ye j ke saath badhta hai aur i aage badhne par ghatta hai. Isliye part kam se kam `m` wala pehla j aur part `whole - m` se bada wala pehla j sirf aage badhte hain. Unke beech sab sahi hain.

## Code likho

Input padho, `countBunds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-bunds-across-convex-field-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: double use karna. Double area 8 times 10^18 tak jaata hai, aur wahan double 1 ka farak nahi dekh sakta.

**Badhte hisse aur prefix areas saare diagonals ko two pointers bana dete hain.**
