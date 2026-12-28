## Samasya

**Sabse paas ke groups jodne wale program ko theek karo, taaki har height stalls ke saare pairs ka mean ho.**

```text
Input     Output
2         1.000000 2.500000 5.666667
4         9.000000
0 1 3 7
1 0 2 6
3 2 0 4
7 6 4 0
2
0 9
9 0
```

Pehli do heights 1 aur 2.5 hain. Aakhri height 7, 6 aur 4 ka mean honi chahiye, yaani 5.666667. Diya gaya program 5.25 likhta hai: wo pair ke liye 6.5 aur akele stall ke liye 4 leta hai aur jod ko aadha kar deta hai.

## Samasya samjho

- Height jod ke waqt ki group distance hai.
- 3 stalls mein kabhi alag size ke groups milkar nayi row nahi banate, isliye kuch dikhta nahi.
- Shuru ki ek galat distance baad mein ye bhi badal sakti hai ki kaunse groups judenge.

> **Note:** Seedhe mean ka apna naam hai, weighted linkage, aur kuch log wahi chahte hain. Bas ye wo distance nahi hai jo is problem mein di gayi hai.

## Hal tak pahuncho

### Example 1: teen stalls ke saamne ek

Group {0, 1} stall 3 se 10 door hai, aur stall 2 usse 4 door hai. Judne ke baad teeno stalls ke time average mein 10, 10 aur 4 hain: 8. 10 aur 4 ka seedha mean 7 hai.

**Kyun ye example?** Number 10 do stalls ke liye khada hai aur 4 ek ke liye, bas yahi galti thi.

### Brute force

Har step mein har do groups ke liye table par wapas jao aur stalls ke saare pairs jodo. Ye sahi hai, par har jod ke liye poori table dobara padhta hai, jabki sirf ek group badla hai.

### Optimal

Jude hue group ke saare pairs ka sum do purane sums ka jod hai. Mean guna size phir se sum hai, isliye nayi row `(size_i * row_i + size_j * row_j) / (size_i + size_j)` hai. Sizes 1 se shuru karo aur row banne ke baad unhe jodo. Program mein baaki sab sahi tha.

## Code likho

Input padho, `join_heights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Row banne se pehle size badha dena. Tab bacha hua group naye stalls ko do baar ginta hai.

**Means tabhi jode ja sakte hain jab yaad ho ki har ek ke peeche kitni values hain.**
