## Samasya

**Har picture ka sabse door friend aur sabse paas stranger dhoondho, mean cost lo, aur slope teeno ko wapas bhejo.**

```text
Input      Output
1          2.50000000 2
3 2 1.00   -0.10000000 -0.80000000
7 7 9      0.60000000 0.30000000
0 0        -0.50000000 0.50000000
3 4
3 0
```

Pictures 0 aur 1 ki cost 3 aur 2 hai. Picture 2 ka friend nahi, lekin dono ki stranger hone se use phir bhi slope milta hai.

## Samasya samjho

- Skip hona sirf anchor wale role ki baat hai.
- Jis anchor ki cost 0 hai, wo divisor mein rehta hai.
- Ek batch ke saare slopes ka sum 0 hota hai, ek jaldi wali jaanch.

> **Note:** Sabse mushkil pictures lena zaroori hai kyunki zyada tar triplets ki cost pehle se 0 hai aur wo kuch nahi sikhate.

## Hal tak pahuncho

### Example 1: ek line par friend aur stranger

Anchor 0 par, friend 3 par, stranger -2 par, margin 1. Cost 3 - 2 + 1 = 2 hai. Friend ka slope +1 hai, isliye step use baayein, paas laata hai. Stranger ka slope bhi +1 hai: -2 se wo aur baayein, door jaata hai. Anchor ko -1 - 1 = -2 milta hai.

**Kyun ye example?** Teen signs aasaani se ulajh jaate hain, aur line par har ek ko aankh se jaanch sakte hain.

### Brute force

Har anchor ke liye saari doosri pictures dekho. 16 numbers wali 2200 pictures par ek batch ke 77 million steps plain Python mein lagte hain.

### Optimal

Squared distances ek product se milti hain: $\|x\|^2 + \|y\|^2 - 2 x \cdot y$. Friends ke liye table mask karo aur har row ka sabse bada lo, phir same runner ko mask karke sabse chhota lo. Whole numbers se ye exact rehta hai, isliye tie pehle index ko jaati hai. Har cost wala anchor $a - f$ aur $a - s$ ke unit vectors ulte signs ke saath bhejta hai. Unhe `np.add.at` se baanto, kyunki ek stranger kai anchors ka ho sakta hai.

## Code likho

Input padho, `hardest_triplets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · dim) hai aur extra space O(n^2) hai.

Aam galti: Friends ke mask mein diagonal chhod dena. Tab ek picture wala runner doori 0 par khud apna friend ban jaata hai aur skip nahi hota.

**Pehle mask karo, phir chuno, aur har hissa jodo.**
