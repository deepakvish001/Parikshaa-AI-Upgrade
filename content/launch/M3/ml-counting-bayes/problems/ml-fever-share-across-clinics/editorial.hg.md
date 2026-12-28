## Samasya

**Har clinic ke size aur bukhaar rate se poore district ka rate nikaalo, aur ye bhi ki har clinic mein bukhaar ka kitna hissa hai.**

```text
Input                  Output
1                      0.166667
3                      0.400000 0.400000 0.200000
200 50 50
0.1000 0.4000 0.2000
```

Clinics mein 300 logon mein 20, 20 aur 10 bukhaar wale patients hain, isliye rate 50/300 hai aur hisse 0.4, 0.4 aur 0.2 hain.

## Samasya samjho

- `patients` mein ginti hai, isliye 1 ke hisse chahiye to unke sum se divide karo.
- Hisson ka sum 1 hota hai, sirf bina bukhaar wale hafte mein sab 0 hote hain.
- Sirf rate zyada hone se hissa zyada nahi hota; size utna hi maayne rakhta hai.

> **Note:** Groups ke rates se ek rate banana total probability kehlata hai. "Ye case kis group se aaya" poochhna unhi numbers ko ulta padhna hai.

## Hal tak pahuncho

### Example 1: ek sheher aur ek gaon ki clinic

Sheher ki clinic mein 400 patients hain, rate 0.05: 20 bukhaar. Gaon ki clinic mein 100 hain, rate 0.3: 30 bukhaar. Overall rate 50/500 = 0.1 hai. Gaon mein 30/50 = 0.6 bukhaar hain.

**Kyun ye example?** Rates ka seedha average 0.175 hai, 0.1 se kaafi door, isliye saaf dikhta hai ki weights ka asar hai.

### Brute force

Clinic ke baad clinic log aur bukhaar wale patients jodo, phir divide karo. Do chhote loops kaafi hain.

### Optimal

Wahi idea poore arrays par: `patients * rates` bukhaar wale patients ka vector hai. Uska sum bata `patients.sum()` overall rate hai, aur vector bata uska apna sum hisse hain. Pehle sum dekho: 0 ho to zeros return karo.

## Code likho

Input padho, `fever_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Rates ka average aise lena jaise saari clinics barabar hon. Ye tabhi sahi hai jab wo sach mein barabar hon.

**Rates ko logon ki ginti mein badlo, logon ko jodo, aur ant mein divide karo.**
