## Samasya

**Har der se aaye offer ke liye batao ki poora network kitna sasta ho jata hai.**

```text
Input    Output
4 4 3    2
1 2 3    3
2 3 8    0
3 4 5
1 4 10
1 3 6
3 4 2
1 2 7
```

Pehla network 3, 8 aur 5 wali sadkein leta hai. 1 aur 3 ke beech ka offer ek loop banata hai jiski sabse mehngi sadak 8 ki hai, to 8 - 6 = 2 bachte hain.

## Samasya samjho

- Quotes se ek sabse sasta tree banta hai.
- Har offer akele dekha jata hai, agle ke liye kuch nahi rakha jata.
- Bachat kabhi negative nahi hoti.

> **Note:** Sirf offer wale do gaon ke beech ka raasta badal sakta hai. Baaki sadkein waisi hi rehti hain.

## Hal tak pahuncho

### Example 1: teen gaon ki ek line

Quotes 1-2 4 ka aur 2-3 9 ka lo, offer 1-3 5 ka. Use jodne se triangle banta hai. Sabse mehngi sadak 9 hat-ti hai aur 5 aati hai, to bachat 4. 5 ka offer 1-2 kuch nahi bachata.

**Kyun ye example?** Isse dikhta hai ki wahi keemat ek jagah kaam aati hai aur doosri jagah nahi.

### Brute force

Har offer ke liye poora network dobara banao. Ye 20000 offers guna 20000 quotes hai.

### Optimal

Quotes sort karo aur aise union-find se groups jodo jo chhote root ko bade ke neeche latkaye aur path kabhi chhota na kare. Har latakne wale link ki cost rakho. Upar jaate hue ye costs badhti hain, aur tree karib 15 levels hi ooncha rehta hai. Offer ke liye us sire se chadho jiska link sasta ho, jab tak dono mil na jayein; aakhri liya link unke beech ki sabse mehngi sadak hai.

## Code likho

Input padho, `offerSavings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:road-offers-how-much-saved-run]]

Time complexity O(m log m + q log n) hai aur extra space O(n + m) hai.

Aam galti: path compression lagana, jo links par rakhi costs mita deta hai.

**Naya edge sirf apne banaye path ke sabse mehnge edge ki jagah le sakta hai.**
