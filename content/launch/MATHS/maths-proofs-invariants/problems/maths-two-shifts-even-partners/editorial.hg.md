## Samasya

**Sorters ko do shifts me aise baanto ki har ek ke apni shift me partners even hon.**

```text
Input   Output
5       01110
01110
10000
10000
10001
00010
```

Shift 1 me sorter 2, 3 aur 4 hain, inme koi do partner nahi. Shift 0 me 1 aur 5 hain, wo bhi partner nahi, to har ginti zero hai.

## Samasya samjho

- `rows[i][j]` `1` hai jab sorter `i` aur `j` partners hain.
- Sirf usi shift ke partners gine jaate hain, aur zero even hai.
- Batwara hamesha hota hai, to impossible wala case nahi.

> **Note:** Kai batware sahi hote hain. Checker koi bhi maan leta hai.

## Hal tak pahuncho

### Example 1: teen leaves wala star

Sorter 1, 2, 3 aur 4 ka partner hai. Teen odd hai, to 1 hatao aur 2, 3, 4 ke pairs ulte karo: ab wo triangle hain, sab even. Teeno ko shift 0 me rakho. Ab sorter 1 shift 1 me apne partners ginta hai: zero, jo even hai, to wo shift 1 me. Result 1000.

**Kyun ye example?** Isse dikhta hai ki ulta karne se odd wala office aasaan ban jaata hai.

### Brute force

Har batwara try karo: 2 ki power 600 kisi bhi computer ke bas ka nahi.

### Optimal

Odd sorters ek ek karke chheelo aur unke partners ke pairs ulte karo. Rows ko bits me rakho to har ulta karna tez hai. Jab sab counts even hon, bache sabko shift 0 do. Phir hataye hue sorters ulte kram me wapas lao, har ek ko us shift me jisme hatate waqt ke partners even hon. Proof har partner ki parity dono shifts me jaanchta hai.

## Code likho

Input padho, `splitShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-two-shifts-even-partners-run]]

Time complexity O(n^2) set operations on n-bit rows hai aur extra space O(n^2) hai.

Aam galti: wapas rakhte waqt original partners use karna, na ki wo jo hatate waqt the.

**Deletion ke baad parity bachani ho to padosiyon ke beech ulta karo.**
