## Samasya

**Ek bhi naya string banaye bina line ko trimmed hisson mein kaise todein?**

```text
Input                             Output
5                                 4
add __12051_|Pune_Jn__||on_time   [Pune_Jn]
show 1 2                          []
show 1 3                          2
add Pune_Jn|x                     yes
same 1 2 2 1
```

Pehla board stored line ke chaar views mein tootta hai. Teesre ki length 0 hai par wo dono separators ke beech hi point karta hai, isliye check paas hota hai.

## Samasya samjho

- `k` separators hamesha `k + 1` fields dete hain.
- Trim sirf hisse ke dono siron ko chhoota hai.
- Views aage ki lines add hone ke baad bhi use hote hain, to unhe stored line ko hi dekhna chahiye.

> **Note:** lines `deque` mein rakhi hain, to aur add karne se purani line hilti nahi.

## Hal tak pahuncho

### Example 1: separator par khatam hone wali line

`_ab_||` lo. Pehla separator position 4 par hai, to pehla hissa `_ab_` hai, trim hokar `ab`. Dono separators ke beech ka hissa khaali hai. Doosre separator ke baad kuch nahi bacha, phir bhi wo ek field hai, khaali wali. Jawab mein teen views hain.

**Kyun ye example?** aakhri khaali field wahi hai jo `start < size` wala loop chhod deta hai.

### Brute force

Characters ek ek karke padho aur `string` mein jodo, `|` aane par push kar do. 200000 characters ke liye time theek hai, par har field ek doosri copy hai, aur aise local strings ke views lautaane wala function unhe mit chuki memory dekhta chhod dega.

### Optimal

`string_view` ek pointer aur length rakhta hai. `find` agla separator deta hai aur `substr` unhi characters ka chhota view banata hai. Loop ke baad aakhri separator ke peeche wala hissa push karo. Trim ke liye pehla aur aakhri aisa character dhoondo jo `_` na ho; koi na ho to `substr(0, 0)` lautaao, jo khaali hai aur line ke andar hi hai.

## Code likho

Input padho, `fields` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(number of fields) hai.

Aam galti: temporary ya local `string` ka view lautaana; view apne characters se zyada jeeta hai.

**View ek khidki hai, isliye khidki ke peeche wali cheez bani rehni chahiye.**
