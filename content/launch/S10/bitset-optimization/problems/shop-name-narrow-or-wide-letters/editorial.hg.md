## Samasya

**Har akshar ki do me se ek chaudai aise chuno ki total g ke sabse paas ho.**

```text
Input   Output
4 21    20
3 5
4 4
7 2
6 9
```

Patle style ka jod 15 hai, aur extras 2, 0, 5 aur 3 hain. 5 se 20 banta hai aur 7 se 22. Dono 21 se ek door hain, to 20 jeetta hai.

## Samasya samjho

- Har akshar paint karna hi hai, koi akshar chhoot nahi sakta.
- Total g se aage ja sakta hai; sirf doori maayne rakhti hai.
- 1000 chaudai wale 1000 akshar se total das lakh tak jaata hai.

> **Note:** Do chaudaiyon me se chunna asal me farak ko lena ya na lena hai.

## Hal tak pahuncho

### Example 1: teen akshar jinke totals me gap hai

Chaudaiyaan (4, 6), (5, 5) aur (1, 8) lo. Base 4 + 5 + 1 = 10 hai aur extras 2, 0 aur 7 hain. Totals 10, 12, 17 aur 19 bante hain. g = 15 ke liye jawab 17 hai.

**Kyun ye example?** Best total g se upar hai, isliye sirf g ke neeche dekhne par 12 milta.

### Brute force

Saare totals ka set rakho aur akshar dar akshar badhao. Das lakh totals aur 1000 akshar par ye karib ek billion steps hain.

### Optimal

Har akshar ki patli chaudai base me jodo. Ab har akshar 0 ya apna farak d jodta hai. Bitset me ban sakne wale extras hain, aur `reach |= reach << d` ek akshar ko S / 64 word operations me nipta deta hai. Aakhir me g minus base se dono taraf dhoondo, chhoti taraf pehle.

## Code likho

Input padho, `bestWidth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-name-narrow-or-wide-lette-run]]

Time complexity O(n · S / 64) hai aur extra space O(S / 64) hai.

Aam galti: greedy se akshar chaude karte jaana jab tak fit ho. Shuru ka ek chauda akshar exact total rok sakta hai.

**Har item ke do choice ho to chhota muft me lo, bacha hua seedha subset sum hai.**
