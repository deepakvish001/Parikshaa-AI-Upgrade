## Samasya

**Saari requests me battery ko follow karo aur stops, rides aur bacha charge batao.**

```text
Input      Output
4 10 2     1 3 3
5 2 7 11
```

Reserve 2 hai. Pehli do rides ke baad 3 units bachte hain, 7 units wali ride ek stop karwati hai, aur 11 units wali ride kabhi safe nahi ho sakti, to wo chhod di jaati hai.

## Samasya samjho

- Charge hi ek state hai jo ek request se agli tak jaati hai.
- Decline hui ride kuch nahi badalti, charge bhi nahi.
- Theek `R` units chhodna allowed hai.

> **Note:** Dono checks ka kram zaroori hai. Jo ride kabhi safe nahi ho sakti use charging sochne se pehle decline karo.

## Hal tak pahuncho

### Example 1: ek chhoti battery aur reserve

B = 12, R = 3 aur rides 6, 10, 4 lo. Pehli ride ke baad 6 bachta hai. 10 wali ride decline hoti hai, kyunki 13, 12 se zyada hai. 4 wali ride sirf 2 chhodegi, to wo 12 tak charge karti hai aur 8 par khatam karti hai. Result 1 stop, 2 rides aur 8 units hai.

**Kyun ye example?** Isme ek decline aur ek stop hai, to ek chhote run me dono rules dikh jaate hain.

### Brute force

Har request ke liye full battery se dobara shuru karo aur pichli saari requests chalao taaki charge pata chale. Ye sahi hai, par 100000 requests par karib 5 billion steps hote hain.

### Optimal

Request ke baad ka charge sirf pehle ke charge aur `d` par depend karta hai. Isliye ek variable kaafi hai. Har ride par, `d + R > B` ho to chhod do. Warna `charge - d < R` hone par refill karo aur stop gino. Phir `d` ghatao aur ride gino. Har request par fixed kaam hai, to poori shift ek pass me ho jaati hai.

## Code likho

Input padho, `runShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:electric-cab-reserve-charging-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: decline check karne se pehle charge kar lena, jisse aise stops gin liye jaate hain jo hote hi nahi.

**Simulation me rules ko diye gaye kram me likho aur theek limit wale cases test karo.**
