## Samasya

**Batao kitne log ja sakte hain jab trains me seats hain aur groups ka aane ka time aur har train ki limit hai.**

```text
Input     Output
3 4       10
5 3 6 2
1 5 2
2 4 3
4 9 1
```

Groups 1 aur 2 poore chale jaate hain, 9 log. Group 3 train 4 me 1 banda bhej sakta hai. Jawab 10 hai.

## Samasya samjho

- Group `i` ka banda sirf `a_i` se aage ki trains le sakta hai.
- `w_i` ek train me ek group ki limit hai, to train khaali seats ke saath bhi ja sakti hai.
- Jaana kisi ke liye zaroori nahi; hum sirf jaane walon ko ginte hain.

> **Note:** 30000 groups aur 2500 trains se 75 million tak pairs bante hain.

## Hal tak pahuncho

### Example 1: 5 aur 1 seats wali do trains, 9 logon ka ek group jiski limit 2 hai

Dono trains paid: 6. Sirf train 2 paid: 1, aur group train 1 ke liye 2 deta hai, to 3. Koi paid nahi: min(9, 4) = 4. Sabse sasta 3 hai, aur sach me 2 + 1 log jaate hain.

**Kyun ye example?** Sabse sasta cut chhoti train ka daam deta hai aur badi train ko limit se rokta hai.

### Brute force

Saare pairs par flow ko 75 million tak edges chahiye, memory aur time dono me bahut zyada.

### Optimal

Sabse bada flow sabse saste cut ke barabar hai. Cut me har train paid hai (kharch `s_j`) ya unpaid. Phir group `min(d, w · k)` deta hai, jahan k uske aane se aage ki unpaid trains ki ginti hai. Aakhri train se pehli tak `best[k]` ke saath chalo. Train apni seats jodti hai, ya k ko ek badhati hai. Yahan aane wale groups har k par `min(d, w · k)` jodte hain. Aisi har line zyada se zyada do baar mudti hai, to difference array sabko ek pass me jod deta hai.

## Code likho

Input padho, `mostPassengers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-trains-after-the-final-run]]

Time complexity O(m^2 + n) hai aur extra space O(m + n) hai.

Aam galti: sabse bade group ko pehle chadhana. Chhoti limit chhote group ko bhi urgent bana deti hai.

**Network bahut bada ho to uske cut ko shabdon me likho aur DP se dhoondho.**
