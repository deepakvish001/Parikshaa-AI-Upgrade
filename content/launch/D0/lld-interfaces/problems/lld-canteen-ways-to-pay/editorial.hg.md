## Samasya

**Ek counter ko aise har object se paise lene do jo `PayMethod` ka vaada nibhata hai.**

```text
Input           Output
7               paid
cash asha 100   paid
khata ravi 60   refused
bill asha 70    110
bill ravi 40    20
bill asha 40
taken
left ravi
```

Asha apne 100 mein se 70 deti hai aur 40 aur nahi de sakti. Ravi ka khata 40 leta hai. Isliye counter ke paas 110 hain, aur Ravi abhi 20 aur udhaar le sakta hai.

## Samasya samjho

- Interface vaadon ki list hai. `pay` jawab ka vaada karta hai, aur ye ki mana karne par kuch nahi badlega.
- `Upi` ki limit sirf `Upi` ko pata hai. Counter use kabhi nahi dekhta.
- `taken` aur `refused` counter ke hain, paise dene ke tareeke ke nahi.

> **Note:** Teeno classes ka code alag hai, aur ye theek hai. Unmein ek jaisa ye hai ki unse kya maanga ja sakta hai.

## Hal tak pahuncho

### Example 1: lunch ke do bill

Nila ke UPI mein 90 hain aur limit 50 ki hai. 60 ka bill mana hota hai aur uske paas 90 hi rehte hain. 45 ka bill bhar jaata hai aur 45 bachte hain. Counter ne 45 liye aur 1 bill mana hua.

**Kyun ye example?** Balance se chhota bill bhi mana ho sakta hai, aur wajah sirf UPI object jaanta hai.

### Brute force

`collect` mein har kism ka `if` daalo aur wahin se cash, UPI aur khata ke fields badlo. Teen kism tak chalta hai. Chauthi ke liye counter phir kholna padega, aur chaar classes ke niyam ek method mein aa jaate hain.

### Optimal

Har class apne paise private rakhti hai aur kuch badalne se pehle mana karne ki saari wajah dekhti hai. `Counter` ek baar `pay` call karta hai, `taken` ya `refused` badhata hai, aur jawab aage deta hai. `Coupons` `Counter` ko badle bina chalta hai.

```text
          «interface»
           PayMethod  <- - - - - - Counter
         pay, left       uses      collect, taken, refused
      ^     ^     ^     ^
      |     |     |     |
    Cash   Upi  Khata  Coupons (the program's)
```

## Code likho

Ek `Counter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(1) hai.

Aam galti: Counter ko `left() >= amount` se khud faisla karne dena. Lagta hai interface istemal ho raha hai, par counter tab ek aisa niyam andaaz se laga raha hai jo uska nahi. UPI ki limit ya coupon us andaaz ko tod dete hain.

**Object ko kaam karne ko kaho, phir uske jawab par bharosa karo.**
