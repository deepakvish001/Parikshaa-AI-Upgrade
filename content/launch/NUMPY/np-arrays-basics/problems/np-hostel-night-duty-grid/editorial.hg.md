## Samasya

**Kaunsi call aisa table deti hai jisme ones theek wahan hon jahan night ka number student ka number plus `shift` ho?**

```text
Input    Output
2        1 0 0 0
3 4 0    0 1 0 0
3 3 -1   0 0 1 0
         1
         0 0 0
         1 0 0
         0 1 0
         1
```

Pehle case mein ones rows aur columns `(0,0)`, `(1,1)` aur `(2,2)` par hain. Nights chaar hain, isliye night `3` par koi nahi aur aakhri line `1` hai.

## Samasya samjho

- Rows students hain aur columns nights, isliye table square hona zaroori nahi.
- Bada shift poori line ko table se bahar dhakel deta hai aur sirf zeros bachte hain.

> **Note:** `np.eye` floats deta hai jab tak doosra dtype na maango.

## Hal tak pahuncho

### Example 1: left khiska hua chart

`4` students, `3` nights aur `shift` `-2` lo. Student `0` ko night `-2` aur student `1` ko night `-1` chahiye, jo hain hi nahi. Student `2` night `0` leta hai aur student `3` night `1`. Night `2` free rehti hai, yaani ek night khali hai.

**Kyun ye example?** isme kuch rows khali hain aur ek column bhi, dono saath dikhte hain.

### Brute force

Do nested loops har box par jaate hain aur column minus row `shift` ke barabar ho to `1` likhte hain. Ye sahi aur padhne mein aasaan hai, par NumPy mein iske liye tayyar builder hai.

### Optimal

`np.eye(students, nights, k=shift, dtype=np.int64)` rows ki ginti, columns ki ginti aur diagonal leta hai. Diagonal `k` mein wo boxes hain jahan column minus row `k` hai, jo is chart ka rule hi hai. Positive `k` ones ko baad ki nights par le jaata hai aur negative baad ke students par. `int64` maangne se `1.` aur `0.` wala table nahi banta.

## Code likho

Input padho, `duty_chart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(students * nights) per case hai aur extra space O(students * nights) hai.

Aam galti: `-shift` dena, jisse chart ulta ho jaata hai, ya square table bana kar kaatna, jisse nights students se zyada hon to duties kho jaati hain.

**`np.eye` mein `k` matlab column minus row.**
