## Samasya

**Square table ki shape ka naam batao aur, shape ho to, uske middle numbers ko multiply karo.**

```text
Input               Output
3                   upper -3.000000
3                   identity 1.000000
2 5 1               none 0.000000
0 -3 4
0 0 0.5
2
1 0.0000000000001
0 1
2
1 2
3 4
```

Pehle board mein numbers sirf middle ke upar hain, isliye wo `upper` hai, aur 2 · (-3) · 0.5 = -3 uska size hai.

## Samasya samjho

- Naam kram se pooche jaate hain, isliye jo board `upper` aur `lower` dono hai use `diagonal` ya `identity` kehte hain.
- 0 ya 1 se zyada se zyada 1e-9 door wala number 0 ya 1 hi maana jaata hai.
- Bina shape wale board ka size yahan 0 hai, middle mein kuch bhi ho.

> **Note:** Ye shapes isliye kaam ki hain ki inke saath kaam sasta hai: aadha table shuru se hi zero pata hota hai.

## Hal tak pahuncho

### Example 1: ek chhota board

Rows (3, 0) aur (7, 2) lo. Middle ke neeche 7 hai, isliye `upper` nahi. Upar 0 hai, isliye `lower` hai. Size 3 · 2 = 6.

**Kyun ye example?** Isse dikhta hai ki ek kona khaali ho to doosra akela naam tay karta hai.

### Brute force

Do loops se har chhed par jao aur jo naam tootein unhe kaat do. Ye n · n seedhe steps hain, sahi, par har niyam ek ek number par dekhna padta hai.

### Optimal

NumPy se neeche ka kona aur upar ka kona maango, baaki sab 0 karke. Kone ki sabse badi absolute value batati hai ki wo khaali hai ya nahi. Dono khaali: middle dekh kar `identity` ya `diagonal`. Ek khaali: `upper` ya `lower`. Koi khaali nahi: `none`.

## Code likho

Input padho, `board_shape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: Absolute value liye bina sabse badi value dekhna. Tab negative numbers se bhara kona khaali lagta hai.

**Do kone aur ek middle shape ke baare mein sab bata dete hain.**
