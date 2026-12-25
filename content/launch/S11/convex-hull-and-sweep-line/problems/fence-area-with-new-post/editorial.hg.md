## Samasya

**Har mumkin naye post ke liye purane posts aur us ek post ke chaaron taraf ki rassi ka do guna area batao.**

```text
Input   Output
4 5     32
0 0     40
4 0     48
4 4     40
0 4     48
2 2
6 2
6 6
-2 2
2 -4
```

Square ka doubled area 32 hai. (6, 2) doubled area 8 ka ek triangle jodta hai, to 40. (6, 6) aise do jodta hai, to 48.

## Samasya samjho

- Har nayi jagah alag hai.
- Andar ya fence par wali jagah purani value rakhti hai.
- Area ko do guna karne se jawab whole rehta hai.

> **Note:** Naya area purane area me un har side ka ek triangle jodne se milta hai jise naya post bahar se dekh sakta hai.

## Hal tak pahuncho

### Example 1: ek taraf door wala post

Square (0, 0), (2, 0), (2, 2), (0, 2) aur post (8, 1) lo. Sirf right side dikhti hai. Uske triangle ka base 2 aur height 6 hai, to area 6. Doubled area 8 se 20 ho jaata hai.

**Kyun ye example?** Dikhne wali side sirf turn test se milti hai, aur baaki teen sides bani rehti hain.

### Brute force

Har jagah ke liye hull dobara banakar naapo. Har jagah par n log n kaam, bahut slow.

### Optimal

Side tab dikhti hai jab naya post uski bahari taraf strictly ho. Dikhne wali sides ek cyclic run banati hain. Post 0 se do cross products batate hain ki uski kaun si sides dikhti hain; zaroorat par fan me binary search, naye post ki taraf ya usse theek ulti taraf, ek dikhne wali aur ek na dikhne wali side deta hai. Unke beech dono disha me aakhri dikhne wali side binary search karo. Run ke triangles ka jod prefix cross sums ka antar aur naye post ke saath ek cross product hai, to har jagah O(log n) me.

## Code likho

Input padho, `grownAreas` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fence-area-with-new-post-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki run aakhri post se post 0 tak ja sakti hai, ya run ko side-side chal kar jodna.

**Convex polygon par dikhne wala hissa ek hi run hai, to uske do sire dhoondho.**
