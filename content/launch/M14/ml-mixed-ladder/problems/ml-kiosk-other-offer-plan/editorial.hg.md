## Samasya

**Jo plan kabhi chala nahi, wo har visit par kitna kamata aur us number par kitna bharosa hai, ye nikalo.**

```text
Input        Output
1            27.843750 8.628830
4 1 2
0.5 0.5
0 0 0.8 10
0 1 0.2 30
0 0 0.8 20
0 0 0.8 12
```

Chaar values 19.75, 52.5, 26 aur 13.125 hain. Average 27.84375 hai. Visit 1 ise sabse zyada hilati hai, kyunki uske offer ka chance sirf 0.2 tha.

## Samasya samjho

- `chance` us offer ka hai jo dikhaya gaya, saare offers ka nahi.
- Guess hamesha log ke doosre hisse se aate hain.
- Jo jodi doosre hisse ne kabhi nahi dekhi, use us hisse ka average milta hai.

> **Note:** Log ke chance sahi hon to sudhaar kharab guess ko average par theek kar deta hai. Guess achhe hon to sudhaar chhota rehta hai aur error bhi.

## Hal tak pahuncho

### Example 1: ek visit

Plan ye offer 0.9 chance se dikhata hai, purana draw 0.3 se. Guess iske liye 40 hai aur doosre ke liye 10: 0.9 · 40 + 0.1 · 10 = 37. Visit ne 50 kamaye, to sudhaar 3 · (50 - 40) = 30. Value 67 hai.

**Kyun ye example?** Isse dikhta hai ki purane draw mein jo visit rare thi, wo plan ki teen visits ki taraf se bolti hai.

### Brute force

Har visit aur har offer ke liye milti visits dhoondhne poora log dobara padho. 40,000 visits aur 20 offers par ye 32 billion steps hain.

### Optimal

Guess sirf hisse, kind aur offer par depend karta hai, isliye do chhoti tables mein sab aa jaata hai. Har jodi ko number `kind * K + offer` do, us number se gino aur jodo, aur khaali jagah par us hisse ka average bharo. Plan guna table, offers ke saath jod kar, har kind ka pehla hissa hai. Baaki har visit par ek lookup hai.

## Code likho

Input padho, `other_plan_earns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n K + C K) hai aur extra space O(n + C K) hai.

Aam galti: Visit ko aise average se parakhna jisme wo khud ho. Tab guess asli paise ki taraf khisak jaata hai aur sudhaar chhota dikhta hai.

**Doosre hisse se guess karo, asli paise se sudhaaro, aur naye chance bata purane chance se tolo.**
