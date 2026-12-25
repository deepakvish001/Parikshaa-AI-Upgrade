## Samasya

**w kilo maal ko limits ke andar k boron me aise bharo ki g kilo ka ek baat sabko divide kare, aur g sabse bada ho.**

```text
Input       Output
60 3 7 30   20
            20 20 20
```

60 ka maal 20-20 ke teen boron me bantta hai, aur 20, 7 aur 30 ke beech hai. Isse bada g nahi chalta, kyunki bade divisor ke teen multiples 60 se zyada ho jaate hain.

## Samasya samjho

- `lo` aur `hi` har bore ki had hain, total ki nahi.
- `g` har bore ke wazan ko poora divide kare.
- Sirf `g` sabse bada hona chahiye; wazan koi bhi sahi ho sakte hain.

> **Note:** Bore alag-alag hona zaroori nahi, aur kai lists sahi ho sakti hain.

## Hal tak pahuncho

### Example 1: ek maal jahan sabse bada divisor fail hota hai

w = 36, k = 3, lo = 10 aur hi = 14 lo. Divisor 18, hi se bada hai. Divisor 12 par multiplier 1 se 1 tak hai, aur 12 ke teen bore 36 banate hain. To g = 12. Agar lo = 13 ho, to 12 halka hai aur 13 ke teen bore hi 36 se zyada hain, to koi packing nahi.

**Kyun ye example?** Isse dikhta hai ki neeche ki had ek achhe dikhne wale divisor ko reject kar sakti hai.

### Brute force

hi se neeche har g try karo aur table se dekho ki g ke k multiples kaunse total bana sakte hain. Ye chhote numbers par chalta hai, 10^12 ke maal par nahi.

### Optimal

Agar g har bore ko divide karta hai, to unke jod w ko bhi karta hai. Isliye sirf w ke divisors candidates hain, aur wo w ke square root tak jode me milte hain. Divisor g ke liye bora g × x hai, jahan x, ceil(lo/g) se hi//g tak hai. Aise k x ka jod k guna sabse chhote se k guna sabse bade tak har poora number banata hai. To g tabhi chalta hai jab w/g us range me ho. Phir har bore ko w/g ka k se bhaag do, aur pehle kuch boron ko ek zyada.

## Code likho

Input padho, `splitLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sack-loads-largest-common-weig-run]]

Time complexity O(√w + k) hai aur extra space O(k) hai.

Aam galti: Sirf hi check karna aur bhool jaana ki sabse chhota multiple lo tak pahunchna chahiye.

**Hisson ka common divisor poore ka bhi divisor hota hai.**
