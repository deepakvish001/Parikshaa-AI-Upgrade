## Samasya

**Names ko room ke hisaab se group kaise karein aur register badle bina sawaalon ke jawab kaise dein?**

```text
Input     Output
3 3       aman ravi
12 aman   neha
7 neha    aman ravi
12 ravi   rooms: 2
12
7
12
```

Room 12 ke liye Aman aur Ravi aaye aur room 7 ke liye Neha, isliye register mein do rooms hain. Room 12 do baar poocha gaya aur dono baar ek jaisa print hua.

## Samasya samjho

- Ek record ek student hai: room aur naam.
- Ek hi naam do baar aa sakta hai aur do baar rakha jaata hai.
- Aakhri line un rooms ko ginti hai jin mein koi hai.

> **Note:** register dekhna aur usme likhna do alag kaam hain.

## Hal tak pahuncho

### Example 1: khali room ke baare mein sawaal

Records `4 sam`, `8 lia`, `4 dev` lo. Room 4 naya hai, to use empty list milti hai aur phir sam. Room 8 ko apni list aur lia. Room 4 ki list pehle se hai, to dev sam ke baad judta hai. Room 6 ke sawaal par `empty` print hona chahiye, aur register mein tab bhi sirf rooms 4 aur 8 rehne chahiye.

**Kyun ye example?** yahan ek rule chhoota to har jawab sahi dikhne par bhi aakhri line badal jaati hai.

### Brute force

Har sawaal par saare records par chalo aur us room wale names chuno. 10000 records aur 10000 sawaalon par ye 10^8 checks hain, Python mein bahut slow.

### Optimal

`defaultdict(list)` room pehli baar use hone par empty list bana deta hai, isliye register banana har record par ek `append` hai. Sawaal ke liye `get(room, [])` call karo: room ho to uski list milti hai, warna ek temporary empty list, aur koi key kabhi nahi judti.

## Code likho

Input padho, `build_register, people_in` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q + output) hai aur extra space O(n) hai.

Aam galti: `people_in` mein `register[room]` likhna; `defaultdict` par ye har poocha gaya room jod deta hai aur room ki ginti badh jaati hai.

**defaultdict mein jodne ke liye `[]` use karo aur dekhne ke liye `get`.**
