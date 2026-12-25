## Samasya

**Sheet ko kaise padhein ki codes ke zero rahein aur anjaan fare anjaan hi rahe?**

```text
Input                Output
1                    101 12.50 125.00
2                    205 20.00 80.00
route,tickets,fare   TOTAL 205.00
101,10,12.50
205,4,20.00
```

Dono rows saaf hain, isliye har amount tickets guna fare hai aur total unka jod.

## Samasya samjho

- Route code number jaisa dikhta hai par text hai.
- Pata nahi aur muft alag hain: `NaN` aur `0.00`.

> **Note:** ek `-` bhi ho to pandas poora fare column text padhta hai.

## Hal tak pahuncho

### Example 1: ek gap wali sheet

`008,2,5.00` aur `009,4,?` lo. `dtype={"route": str}` se padhne par `008` bana rehta hai. Fare column text hai, `"5.00"` aur `"?"`; coerce wala `to_numeric` 5.0 aur NaN deta hai. Amounts 10.00 aur NaN hain, aur total 10.00.

**Kyun ye example?** isme dono jaal ek saath dikhte hain, zeros aur text wala nishaan.

### Brute force

Har line ko khud comma se todo aur fare ko chaaron nishaanon se milao. Kaam ho jaata hai, par types aur missing values haath se sambhalne padte hain.

### Optimal

`read_csv` har column ka type andaaze se chunta hai. `route` ke liye `dtype` dekar andaaza rok do. `fare` mein khaali aur `NA` pehle se missing hain, par `-` aur `?` column ko text bana dete hain, isliye `pd.to_numeric(errors="coerce")` se convert karo. `NaN` ke saath calculation `NaN` deta hai, aur `sum` use chhod deta hai.

## Code likho

Input padho, `collect` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: gaps ko 0 se bharna, jisse chhup jaata hai ki fare pata hi nahi tha.

**Padhne ke baad aur calculation se pehle dtypes check karo.**
