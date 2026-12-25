## Samasya

**Tokens sort karo, ye jaante hue ki koi slip apni jagah se `k` jagah se zyada door nahi.**

```text
Input         Output
6 2           1 2 3 4 5 6
3 1 2 6 4 5
```

Tray me 3, 1, 2, 6, 4, 5 hai. Pehli teen slips me 1 sabse chhota hai, to wo pehle aata hai. Phir 2 aur 3, aur doosre group se 4, 5 aur 6.

## Samasya samjho

- `k` input ke baare me ek vaada hai, output par koi limit nahi.
- Barabar tokens sab rehte hain.
- `k = 0` ho to tray pehle se sorted hai.

> **Note:** Poora sort bhi sahi jawab deta hai, par vaade ko use nahi karta. Interview me kaam `log k` par depend hona chahiye.

## Hal tak pahuncho

### Example 1: ek slip apni jagah se door

Maan lo `k` 3 hai aur slips 20, 30, 40, 10, 50. Heap me 20, 30, 40 aate hain. Phir 10 aata hai, heap me chaar ho jaate hain, aur sabse chhota 10 nikalta hai. Phir 50 aata hai aur 20 nikalta hai. Aakhir me heap 30, 40 aur 50 deta hai.

**Kyun ye example?** Token 10 theek 3 jagah chalta hai, jo vaade ke andar sabse mushkil case hai.

### Brute force

Har baar bachi hui agli `k + 1` slips dekho aur sabse chhoti lo. Ye lagbhag `n · k` steps hai, yahan 500 million, jo slow hai.

### Optimal

Pehli jagah wala token pehli `k + 1` slips me hi hota hai, kyunki wo `k` jagah se door nahi ho sakta. Use nikaalne ke baad doosri jagah ke liye bhi yahi baat ek aur slip jod kar sach hai. To min-heap rakho. Har slip push karo. Jab heap me `k` se zyada slips hon, sabse chhoti pop karke jawab me daalo. Aakhir me baaki pop karo. Heap me kabhi `k + 1` se zyada values nahi hoti, to har step `log k` jitna mehenga hai.

## Code likho

Input padho, `sortNearly` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-tokens-slightly-s-run]]

Time complexity O(n log k) hai aur extra space O(k) hai.

Aam galti: heap me sirf `k` slips hote hi pop kar dena. Tab theek `k` jagah late slip chhoot jaati hai. Alag alag blocks sort karna bhi fail hota hai, kyunki slip border paar kar sakti hai.

**Zyada se zyada `k` jagah ka vaada matlab `k + 1` ka heap.**
