## Samasya

**Semicolon se bani string ko table kaise banayein, bina token codes kharab kiye?**

```text
Input               Output
1                   3 155
3                   007 120 045
token;name;amount
007;Asha;60
120;Ravi;45
045;Meena;50
```

File mein teen students hain, isliye table mein teen rows hain. Unke amounts 60, 45 aur 50 milkar 155 hote hain, aur tokens waise hi nikalte hain jaise likhe the.

## Samasya samjho

- Poori file ek string ke roop mein aati hai, disk par file nahi hai.
- Separator `;` hai.
- Token number jaisa dikhta hai par wo code hai.

> **Note:** token ek baar number ban gaya to uske aage ke zeros wapas nahi milte.

## Hal tak pahuncho

### Example 1: milte julte tokens wale do students

Lines `08;Asha;20` aur `8;Ravi;30` lo. Agar pandas type khud andaza lagaye, to dono tokens number 8 ban jaate hain aur dono students mein fark nahi bachta. Agar column text ki tarah padha jaaye, to pehla `08` rehta hai aur doosra `8`. Amounts phir bhi numbers hain, unka total 50 hai.

**Kyun ye example?** isse dikhta hai ki nuksaan padhte waqt hota hai, print karte waqt nahi.

### Brute force

String ko lines mein todo aur har line ko `;` par, phir tokens aur amounts ki lists rakho. Ye text par ek pass hai aur kaafi tez hai, par todna aur type badalna tumhe khud likhna padta hai, aur har naye column ke liye aur code chahiye.

### Optimal

`read_csv` ko file chahiye, isliye string ko `StringIO` mein lapeto, jo khuli file jaisa chalta hai. `sep=";"` do taaki har line sahi jagah se toote. `dtype={"token": str}` do taaki sirf ye column text rahe, aur pandas `amount` ko phir bhi integers samjhe. Pehli line apne aap column names ban jaati hai. Kaam text par ek pass hai, isliye saari 4000 rows bhi jaldi ho jaati hain.

## Code likho

Input padho, `read_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: token ko number padh kar baad mein zeros se bharna; har token ki lambai alag hai, isliye padding galat andaza lagati hai.

**Jo column sirf number jaisa dikhta hai, uska type read_csv ko bata do.**
