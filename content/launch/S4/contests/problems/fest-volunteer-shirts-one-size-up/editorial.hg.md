## Samasya

**Zyada se zyada volunteers ko unke size ya ek size badi shirt do.**

```text
Input     Output
4         5
3 1 0 2
1 4 1 1
```

Size 1 ki akeli shirt size 1 ko milti hai. 2 ruke hue aur size 2 wala 1, size 2 ki 4 me se 3 shirts lete hain. Size 4 ke 1 volunteer ko size 4 ki shirt: 5.

## Samasya samjho

- Size `i` wale volunteer ko sirf shirts `i` aur `i+1` aati hain.
- Size `i+1` ke baad bacha volunteer kuch nahi paata.
- Ginti 2^31 se badi ho sakti hai.

> **Note:** Size `i-1` walon ka aakhri mauka size `i` ki shirts hain, jabki size `i` walon ke paas abhi size `i+1` bacha hai.

## Hal tak pahuncho

### Example 1: order matter karta hai

Sizes 1 aur 2 par 1 volunteer each hai. Sizes 1, 2, 3 ki shirts 0, 1, 1 hain. Size 2 par akeli shirt size 1 wale ko jaati hai. Size 2 wala wait karke size 3 ki shirt leta hai. Dono ko shirt mili.

**Kyun ye example?** Size 2 ki shirt uske apne volunteer ko dene par sirf 1 aadmi ko shirt milti.

### Brute force

Har size ki shirts baantne ke saare tareeke try karo. Ginti ke saath tareeke bahut tezi se badhte hain.

### Optimal

Sizes chhote se bade tak chalo aur yaad rakho ki pichhle size ke kitne ruke hain. Size `i` par shirts pehle unhe do, phir size `i` ko. Size `i` ke bache wait karte hain, aur `i-1` ke bache chhoot jaate hain. Kisi aur choice ko isse badalne par kabhi kam logon ko shirt nahi milti.

## Code likho

Input padho, `mostDressed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-volunteer-shirts-one-size-run]]

Time complexity O(k) hai aur extra space O(1) hai.

Aam galti: apne size ko pehle dena, ya purane volunteers ko ek step se zyada le jaana.

**Pehle use do jiske mauke sabse jaldi khatam hote hain.**
