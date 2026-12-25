## Samasya

**Kaunsi class beds in use ko zero aur ward ke size ke beech rakhti hai?**

```text
Input   Output
3 2 4   yes 2
1 1 2   no 2
1 1 2   yes 1
2 1 1   yes 2
1 2 2
```

Sample 1 mein ward 1 ke 3 beds hain. 2 patients ke baad sirf 1 bed khaali hai, to agle 2 ke group ko `no` milta hai aur ginti 2 rehti hai. Ek discharge ke baad ginti 1 hai.

## Samasya samjho

- Refuse hui request kuch nahi badalti, par ginti phir bhi print hoti hai.
- Dono wards do alag objects hain, to har ek ke apne fields chahiye. `static` field dono mein share ho jaata.

> **Note:** zero ya usse kam ka group hamesha refuse hota hai.

## Hal tak pahuncho

### Example 1: chaar beds wala ward

Ward mein 4 beds hain. `admit(3)` allowed hai, used 3 ho jaata hai. `admit(2)` ko 2 chahiye par khaali sirf `4 - 3 = 1` hai, to `false`. `discharge(5)` 3 se zyada maangta hai, wo bhi refuse. `discharge(3)` ke baad 0.

**Kyun ye example?** isse dikhta hai ki rule ke dono sire, zero aur full, surakshit hain.

### Brute force

Tum `main` mein saade variables rakh kar har badalne wali jagah par wahi checks likh sakte ho. Chalta hai, par har nayi jagah par check bhoolne ka naya mauka hai, aur `used = -5` jaisi line ko kuch nahi rokta.

### Optimal

`beds` aur `used` ko `private` banao. Class ke bahar ka code unme likh nahi sakta, to `used` badalne ke raaste sirf `admit` aur `discharge` hain. Har ek pehle check karta hai ki request allowed hai, tabhi field badalta hai. Agar object bante waqt rule sach hai aur har method use sach rakhta hai, to wo hamesha sach rahega.

## Code likho

Ek `Ward` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `used + k > beds` likhna. Bada `k` ho to jod `int` ki limit paar karke negative ban jaata hai aur group andar aa jaata hai. `k > beds - used` overflow nahi ho sakta.

**Private field aur check karne wala method milkar aisa vaada dete hain jise koi caller tod nahi sakta.**
