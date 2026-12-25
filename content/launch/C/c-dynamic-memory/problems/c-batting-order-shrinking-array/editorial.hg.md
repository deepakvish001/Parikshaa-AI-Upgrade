## Samasya

**Kaunse functions batting order ko aise block mein rakhte hain jo bharne par badhe aur zyada khali hone par jagah lautaye?**

```text
Input   Output
7       1 2
4 7     3 4
4 9     5
1 1 5   no
4 2     held 1
3 1     held 0
2 0
3 5
```

Pehle do numbers 2 ke block mein aa jaate hain. Teesre ko jagah chahiye, to capacity do guni hokar 4. Chautha number bhi aa jaata hai. Ek hataane par 4 mein 3 bachte hain, to kuch chhota nahi hota, aur position 5 hai hi nahi.

## Samasya samjho

- `n` batata hai kitne numbers rakhe hain; `cap` batata hai block mein kitne aate hain.
- Mana hua operation dono ko nahi badalta.
- Aakhri do lines `order_free` se pehle aur baad ke pakde blocks dikhati hain.

> **Note:** aadhe par nahi, chauthai par chhota karne se block ek hi border par baar baar bada chhota nahi hota.

## Hal tak pahuncho

### Example 1: khali ho jaane wali list

Khali se shuru karo aur 4 aur 8 push karo: capacity 2, ek block. 6 push karo: bhara hai, to capacity 4. Do baar hatao: doosri baar 4 mein 1 bachta hai, yaani chauthai, to capacity 2. Ek aur hatao: kuch nahi bacha, block free aur capacity 0.

**Kyun ye example?** chhe steps mein badhna, chhota hona aur free hona, teeno aa jaate hain.

### Brute force

Har badlav par theek `n` numbers ka naya block list ke liye sahi hai, par har baar saare numbers copy karta hai. 120000 pushes par ye arbon copies hain.

### Optimal

Bharne par do guna karo. Tab har copy ka kharch pehle ke bahut saare saste pushes mein bant jaata hai, to push ausatan constant hota hai. Khisakane ke liye `memmove`, kyunki source aur target overlap karte hain. Sirf chauthai par chhota karo aur zero par free.

## Code likho

Input padho, `order_insert` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) for changes at the end hai aur extra space O(n) hai.

Aam galti: list khali hone par block rakhe rehna, ya aadha khali hote hi aadha karna; capacity ya held count galat ho jaata hai.

**Jo block maanga hai, use lautaane ka ek pal zaroor hona chahiye.**
