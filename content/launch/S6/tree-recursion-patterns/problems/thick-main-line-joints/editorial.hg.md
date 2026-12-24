## Samasya

**Un joints ko gino jinka grade pump joint ke grade ke barabar hai.**

```text
Input       Output
5           2
1 2 3 4 5
```

Joint 2 ke neeche ke do ends use grade 2 dete hain. Pump joint 2 aur 1 dekhta hai, to 2 hi rakhta hai. Joint 2 aur pump joint milkar main line hain.

## Samasya samjho

- Tree level by level diya hai, aur tag numbers se koi matlab nahi.
- Grade sirf wahan badhta hai jahan barabar grade ke do side milte hain.
- Jawab joints ki ginti hai, grade nahi.

> **Note:** Grade height nahi hai. Bahut lambi ek hi line ka grade bhi 1 rehta hai.

## Hal tak pahuncho

### Example 1: line ke neeche ek fork

`1 2 -1 3 4` lo. Joints 3 aur 4 ka grade 1 hai. Joint 2 ke dono side barabar hain, to use 2 milta hai. Pump joint ka ek hi side hai, to uska bhi 2. Main line par do joints hain.

**Kyun ye example?** Fork ke upar ki akeli pipe dikhati hai ki ek side apna grade bina badle upar bhejti hai.

### Brute force

Har joint ke liye uska poora hissa dobara grade karo, phir gino. Ye sahi hai, par 10000 joints ki line par lagbhag 50 million steps lagte hain.

### Optimal

Joint ko sirf apne dono side ke grade chahiye. Isliye ek recursion jo grade lautaye kaafi hai. Na hone wala side 0 maana jaata hai, jisse bina pipe wale joint ko 1 milta hai aur ek pipe wala joint neeche ka grade rakhta hai. Har joint par ek chhoti array me uske grade par 1 jodo. Recursion khatam hone par pump joint ke grade wali jagah padho.

## Code likho

Input padho, `mainLineJoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thick-main-line-joints-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: har joint par bade side me 1 jodna, jo height nikaalta hai.

**Ek value upar lautao aur ginti side me karte raho.**
