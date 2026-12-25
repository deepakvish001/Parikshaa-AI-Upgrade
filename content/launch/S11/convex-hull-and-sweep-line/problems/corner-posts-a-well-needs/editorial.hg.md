## Samasya

**Har kuen ke liye wo corners gino jinhe hatane par kuan fence ke bahar chala jaaye.**

```text
Input   Output
6 5     0
6 6     1
2 6     2
0 3     -1
2 0     0
6 0
8 3
4 3
3 1
4 0
9 3
5 3
```

(4, 3) kaafi andar hai, koi kaat wahan nahi pahunchti. (3, 1) sirf (2, 0) wale chhote triangle me hai. (4, 0) do chhote triangles me hai. (9, 3) shuru se bahar hai.

## Samasya samjho

- Corner hatane par teen padosi posts wala ek chhota triangle katta hai.
- Naye seedhe fence par pada kuan khota nahi.
- Estate ke bahar wale kuen ka jawab `-1` hai.

> **Note:** To jawab un chhote triangles ki ginti hai jo kuen ko kati hui taraf strictly pakadte hain.

## Hal tak pahuncho

### Example 1: ek square aur ek kuan

Square (0, 0), (10, 0), (10, 10), (0, 10) aur kuan (9, 2) lo. (10, 0) hatane par line y = x bachti hai, aur kuan uske neeche hai, to kho gaya. (0, 0) hatane par x + y = 10 bachti hai, aur 11 safe taraf hai. (10, 10) hatane par bhi x + y = 10, par ab safe taraf neeche hai, to 11 kho gaya. (0, 10) hatana safe hai. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki do alag corners ek hi kuen ko kho sakte hain.

### Brute force

Har removal ke baad kuen ko polygon se test karo. Har removal par lagbhag n steps lagte hain, 20000 corners aur kuon ke liye bahut slow.

### Optimal

Corner `i` tabhi kho sakta hai jab kuan post `i-1` se post `i+1` wali line ke strictly right me ho. Post 0 se diagonals kheencho. Corner `i` (2 se `n-2`) ka chhota triangle post `i` ke dono taraf wale fan triangles ke andar hota hai. Isliye binary search se kuen ka fan triangle `k` dhoondho, aur corners `k`, `k+1` ke saath `n-1`, `0`, `1` test karo, jinke triangles me post 0 hai. Set use karo taaki koi corner do baar na gine.

## Code likho

Input padho, `criticalCorners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:corner-posts-a-well-needs-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: post 0 ke aas-paas wale teen corners bhool jaana, ya ek candidate ko do baar ginna.

**Jab badlav local ho, to poochho ki point ko kaun si gini-chuni jagahein chhoo sakti hain.**
