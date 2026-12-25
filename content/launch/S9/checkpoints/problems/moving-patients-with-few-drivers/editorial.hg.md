## Samasya

**`m` ambulances aise chuno ki `p` patients kam se kam minutes me nikal jaayein.**

```text
Input    Output
3 2 20   14
4 10
3 6
1 1
```

`14` minutes me values `4`, `6` aur `14` hain, aur do sabse badi ka sum `20` hai. `13` minutes me sum sirf `19` hai.

## Samasya samjho

- Trip tabhi ginti hai jab poori ho, to `T` minutes me ambulance `i` `c_i × floor(T / t_i)` patients le jaati hai.
- Team ek hi baar chuni jaati hai, par best team is par depend karti hai ki kaam kitni der chalega.
- Jawab `10^15` tak ja sakta hai.

> **Note:** Team pehle se jaanne ki zarurat nahi. Pehle time fix karo, phir best team saaf dikhti hai.

## Hal tak pahuncho

### Example 1: best ambulance time ke saath badalti hai

Ek driver `c = 5, t = 9` wali ambulance le sakta hai ya `c = 1, t = 2` wali. 4 patients ke liye chhoti ko 8 minutes chahiye aur badi ko 9. 100 patients ke liye badi ko 180 minutes chahiye aur chhoti ko 200.

**Kyun ye example?** Ambulances ki koi ek ranking har `p` ke liye sahi nahi hoti.

### Brute force

Har minute aur `m` ambulances ka har set try karo. Ye sirf bahut chhote input par chalta hai.

### Optimal

Agar `T` minutes kaafi hain, to zyada minutes bhi kaafi hain. To `T` par binary search karo. Fixed `T` ke liye har ambulance ki value nikalo, sort karo, aur `m` sabse badi jodo. Jawab zyada se zyada `p` guna sabse chhoti trip hai, kyunki wo akeli ambulance tab tak kaam khatam kar degi. 64 bits use karo, aur safety ke liye har value ko `p` par cap karo.

## Code likho

Input padho, `fewestMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:moving-patients-with-few-drive-run]]

Time complexity O(n log n · log(p · min t)) hai aur extra space O(n) hai.

Aam galti: search se pehle sabse zyada patients per minute wali `m` ambulances chun lena.

**Jab chunav jawab par depend kare, to pehle jawab guess karo aur phir chuno.**
