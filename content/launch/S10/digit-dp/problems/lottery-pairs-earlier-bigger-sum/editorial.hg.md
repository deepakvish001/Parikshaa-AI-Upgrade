## Samasya

**x < y ≤ N wale wo pairs gino jinme x ka digit sum y se bada ho.**

```text
Input   Output
20      51
```

y = 10 ka weight 1 hai, to x = 2 se 9 ginte hain. 20 tak har y ki ginti jodne par 51 milta hai.

## Samasya samjho

- Hum pairs gin rahe hain, isliye do numbers ek saath banate hain.
- Zeros se bharne par weight nahi badalta.
- Aakhir me sirf weights ka comparison matter karta hai.

> **Note:** N me 100 digits ho sakte hain, to tickets list karna namumkin hai.

## Hal tak pahuncho

### Example 1: 12 tak ke pairs

N = 12 lo. Upset me chhota ticket zyada bhaari hona chahiye. y = 10 (weight 1) ke liye x = 2 se 9 se 8 pairs. y = 11 (weight 2) ke liye x = 3 se 9 se 7 pairs. y = 12 (weight 3) ke liye x = 4 se 9 se 6 pairs. Total 21 hai.

**Kyun ye example?** Isse dikhta hai ki har naye y ke saath jawab kaise badhta hai.

### Brute force

Saare pairs try karo. N = 10^6 par hi karib 5·10^11 pairs ho jaate hain.

### Optimal

x aur y ke digits saath me baayen se chuno. Ek flag batata hai ki y abhi tak N ke barabar hai, doosra ki x pehle hi y se chhota ho chuka hai. Jab tak x chhota nahi hua, uska digit y ke digit se bada nahi ho sakta. Dono weights 900 tak ja sakte hain, par matter sirf antar karta hai, to wahi rakho. Antar -900 aur 900 ke beech rehta hai. Aakhir me wo states jodo jinme x chhota ho aur antar positive ho.

## Code likho

Input padho, `countUpsets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-pairs-earlier-bigger-s-run]]

Time complexity O(L^2 · 19 · 4), L is the number of digits hai aur extra space O(L) hai.

Aam galti: dono digit sums rakhna, jisse table sau guna se bhi badi ho jaati hai.

**Jab do totals ka sirf comparison chahiye, to unka antar rakho.**
