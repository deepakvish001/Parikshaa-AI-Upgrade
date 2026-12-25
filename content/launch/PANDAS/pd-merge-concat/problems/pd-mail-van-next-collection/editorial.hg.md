## Samasya

**Har chitthi kaunsi van le jaati hai, aur chitthi kitna wait karti hai?**

```text
Input         Output
1             1 51 30
3 3 30        2 -1 -1
1 kota 100    3 51 0
2 puri 110
3 kota 130
51 kota 130
52 puri 141
53 kota 200
```

Letter 1 ko van 51 poore 30 minute baad milti hai. Letter 2 ko 31 minute wait karna padta, to `-1 -1`. Letter 3 ko van 51 apne hi minute par milti hai.

## Samasya samjho

- Van usi office ki honi chahiye.
- Same minute chalta hai, aur bilkul `limit` ka wait bhi.
- Output input ke order mein hai, ghadi ke order mein nahi.

> **Note:** `merge_asof` ko sorted input chahiye, isliye pehle asli order bachana padta hai.

## Hal tak pahuncho

### Example 1: do chitthiyan, ek van

Office agra ki van minute 40 par aati hai. 45 par post hui chitthi ko baad ki koi van nahi milti, to `-1`. 25 par post hui chitthi use 15 minute baad milti hai. Letters isi order mein diye hain to answers bhi isi order mein chahiye, isliye sort se pehle rows ko number dete hain.

**Kyun ye example?** sort order badal deta hai, aur position column use wapas lata hai.

### Brute force

Har letter ke liye apne office ki har van check karo aur window ke andar sabse pehli rakho. Sahi hai, par hazaron letters aur vans par lakhon checks hote hain.

### Optimal

Har letter ki position jodo, letters ko `time` se aur vans ko unke time se sort karo, jise `arrives` naam do taaki join mein dono bachein. `merge_asof` ko `by="office"`, `direction="forward"` aur `tolerance=limit` ke saath chalao. Exact match by default allowed hai. Position se sort karo, wait nikalo, aur type whole number karne se pehle khali values `-1` se bharo.

## Code likho

Input padho, `next_van` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((l + v) log(l + v)) hai aur extra space O(l + v) hai.

Aam galti: `van` aur `wait` mein `NaN` ya decimal chhod dena, ya `by` bhoolna jisse doosre office ki van mil jaaye.

**"Is time ke baad wala agla" sunte hi `merge_asof` socho.**
