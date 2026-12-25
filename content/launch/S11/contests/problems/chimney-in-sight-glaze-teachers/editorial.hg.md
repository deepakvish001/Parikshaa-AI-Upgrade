## Samasya

**Har kumhaar ke liye kumhaar 1 tak ki sabse sasti lesson chain nikaalo.**

```text
Input        Output
5            0 32 62 16 48
9 4 6 7 3
8 3 2 9 4
3 4 10 2 6
```

Kumhaar 2, kumhaar 1 ko 32 deta hai. Kumhaar 3, 80 aur 62 me chunta hai. Kumhaar 4, kumhaar 2 ko nahi dekh sakta aur 16 deta hai. Kumhaar 5, kumhaar 1 ko 48 deta hai.

## Samasya samjho

- Teacher dikhna chahiye: beech me koi chimney teacher ki chimney jitni unchi nahi.
- Step ka kharch teacher ke rate aur student ke lessons par tika hai.
- Padosi `i - 1` hamesha dikhta hai, to har kumhaar ka teacher hota hai.

> **Note:** Dikhne wale kumhaar bilkul strictly ghatti height wala stack hain.

## Hal tak pahuncho

### Example 1: teen kumhaar

Chimneys 5, 3, 4, rates 4, 1, 2, lessons 1, 2, 10. Kumhaar 2, 4·2 = 8 deta hai. Kumhaar 3 ko kumhaar 2 dikhta hai, aur chimney 3 ke upar se kumhaar 1 bhi: 8 + 1·10 = 18 ya 0 + 4·10 = 40, to 18. Phir chimney 4 kumhaar 2 ko stack se hata deti hai.

**Kyun ye example?** Isme door ka dikhne wala teacher bhi hai aur stack se nikalne wala kumhaar bhi.

### Brute force

Har kumhaar ke liye saare pehle wale dekho. Sabse bade size par assi crore steps.

### Optimal

Nayi chimney `h_i` har us kumhaar ko pop karti hai jiski chimney `h_i` se badi nahi. Stack ka har kumhaar ek line `cost_j + s_j·x` hai, aur kumhaar `i`, `x = t_i` par sabse neechi line maangta hai. Ye Li Chao tree deta hai. Kumhaar ulte kram me nikalte hain, to har node ka badlaav log karo aur pop par undo karo. Query pop karne se pehle lo, kyunki chimney `i` khud kumhaar `i` se kuch nahi chhupati.

## Code likho

Input padho, `lessonCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chimney-in-sight-glaze-teacher-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: pop hue kumhaaron ki lines rakhna, ya aisa convex hull lagana jise slope ke kram me lines chahiye, jo rates nahi dete.

**Jab cheezein ulte kram me nikalti hain, to undo log sirf insert wale structure ko poora bana deta hai.**
