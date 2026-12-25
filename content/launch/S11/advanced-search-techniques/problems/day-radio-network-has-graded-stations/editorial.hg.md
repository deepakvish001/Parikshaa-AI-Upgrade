## Samasya

**Har request ke liye wo pehla din nikaalo jab u ke network me range wale grade ke k stations hon.**

```text
Input     Output
4 3 4     3
5 2 8 6   2
1 2       -1
3 4       0
2 3
1 5 9 2
3 6 8 2
1 1 1 1
2 2 2 1
```

Din 1 par 1 aur 2 jude, din 2 par 3 aur 4, din 3 par dono groups. Station 1 ko 5 se 9 ke do grades din 3 par hi milte hain.

## Samasya samjho

- Grades fixed hain; sirf networks badalte hain.
- Din 0 matlab kisi link se pehle.
- Range `lo..hi` me dono ends shaamil hain.

> **Note:** Network kabhi station nahi khota, to count sirf badhta hai aur din binary search ho sakta hai.

## Hal tak pahuncho

### Example 1: do chhote groups

Lists `[1]`, `[2]`, `[3]`. 2 aur 3 jodne par `[2, 3]`, phir 3 aur 1 jodne par `[2, 3, 1]`. Ab tak ka har network is order ka block hai.

**Kyun ye example?** Isse dikhta hai ki lists jodne se purane networks saath rehte hain.

### Brute force

Har request ke liye links replay karke gino. Ye q guna m hai, crore-on link replays.

### Optimal

Pehle saare unions chalao, chhote root ki member list bade ke peeche jodte hue, aur final lists ko ek ke baad ek rakho. Kisi bhi din ka network ab ek block hai jo uske root se shuru hota hai. Segment tree jiske har node me grades sorted hain, block ke andar `[lo, hi]` wale grades har node par do binary search se ginta hai. Ab saari requests ka binary search saath karo: har round unions shuru se replay karo aur har request ko uske middle din par test karo.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:day-radio-network-has-graded-s-run]]

Time complexity O((m + q · log² n) log m) hai aur extra space O(n log n + m + q) hai.

Aam galti: search din 1 se shuru karna, ya roots ki jagah stations jodna.

**Merges se bana order badalte sets ko fixed ranges bana deta hai.**
