## Samasya

**Un logon ko gino jinke theek ek grandchild hai.**

```text
Input                Output
8                    2
1 2 3 4 -1 -1 -1 5
```

Head 1 do level neeche sirf 4 tak pahunchta hai, aur 2 sirf 5 tak. Aur kisi ka grandchild nahi, to jawab 2.

## Samasya samjho

- Har number ek insaan hai, aur `-1` yaani wo child nahi hai.
- Grandchild theek do level neeche hota hai.
- Bachchon ki ginti se farak nahi padta.

> **Note:** Ek bachcha aur ek grandchild alag cheezein hain.

## Hal tak pahuncho

### Example 1: do bachche, ek grandchild

`6 1 2 -1 -1 3` lo. 6 ke bachche 1 aur 2 hain. 1 ka koi nahi aur 2 ka ek, to 6 ka ek grandchild hai aur wo gina jaata hai. 2 ka bachcha hai par grandchild nahi. Jawab 1.

**Kyun ye example?** 6 ke do bachche hain phir bhi grandchild sirf ek hai.

### Brute force

Har insaan ke har bachche par jao, uske bachche list karo, aur dekho ki list me ek hi hai. Ye O(n) hai par tree arrays me chahiye.

### Optimal

Parent ko bas ye jaanna hai ki uske har bachche ke kitne bachche hain. To recursive walk apne node ke bachchon ki ginti lautaye, na hone wale node ke liye 0. Dono jawab jodo. Jod 1 ho to is insaan ka theek ek grandchild hai.

## Code likho

Input padho, `oneGrandchild` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grandparents-with-one-grandchi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek bachche wale log ginna, ya kisi ek side ke 1 lautane par gin lena.

**Parent ko wahi lautao jo parent ko chahiye.**
