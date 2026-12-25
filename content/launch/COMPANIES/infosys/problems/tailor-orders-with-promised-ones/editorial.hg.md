## Samasya

**Saare pakke order rakhte hue time par sabse zyada order lo, aur phir sabse kam time lagao.**

```text
Input    Output
4        3 7
4 5 0
2 6 0
3 9 1
2 10 0
```

Deadlines pehle se kram me hain. Order 1, 2 aur 3 minute 4, 6 aur 9 par khatam hote hain, sab time par. Order 4 minute 11 par khatam hota hai, jo uski deadline 10 ke baad hai, to sabse lamba bina pakka order, 4 minute wala, hata do. Teen order bachte hain, 7 minute ka kaam.

## Samasya samjho

- Deadlines minute 0 se gini jaati hain, order shuru hone se nahi.
- Pakka order lamba ho sakta hai, tab kai free order nikaalne padte hain.
- Doosra number liye gaye orders ka total silaai time hai.

> **Note:** Order ka set tay ho, to sabse pehli deadline wale se silna sabse achha hai. Isliye sirf set chunna matter karta hai.

## Hal tak pahuncho

### Example 1: ek bada pakka order

3, 3 aur 3 minute ke free orders deadline 10 ke saath lo, aur 9 minute ka pakka order deadline 11 ke saath. Aakhri par time 18 ho jaata hai. 3 hatao: 15. 3 hatao: 12. 3 hatao: 9. Sirf pakka order bachta hai.

**Kyun ye example?** Yahan ek baar hataana kaafi nahi, to dikhta hai ki jab tak late ho tab tak hataana hai.

### Brute force

Har aisa set aazmao jisme saare pakke order hon. Ye 2^n sets hain, 20 ke aage bekaar.

### Optimal

Deadline ke kram me chalo aur har order lo. Total time current deadline paar kare to max-heap se sabse lamba non-pakka order hatao, aur late ho to dohraao. Sabse lamba hataane se ginti sabse zyada rehti hai aur aage ke liye sabse zyada jagah bachti hai. Koi free order na bache to pakke order ho hi nahi sakte.

## Code likho

Input padho, `planOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-orders-with-promised-on-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Naya order fit na ho to use mana kar dena. Aksar koi purana lamba order chhodna behtar hota hai.

**Pehle lo, baad me sabse lambe par pachtao.**
