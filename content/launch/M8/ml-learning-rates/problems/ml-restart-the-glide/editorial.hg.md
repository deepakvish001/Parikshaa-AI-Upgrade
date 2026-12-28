## Samasya

**Har pooche gaye step ke liye batao ki wo kis round mein hai aur uska rate kya hai, jab har round pichhle se ek poore factor jitna lamba ho.**

```text
Input            Output
1                0 10.000000000
10 2 4 2 0.5 5   0 6.000000000
0 2 4 8 12       1 6.000000000
                 1 4.000000000
                 2 4.000000000
```

4, 8 aur 16 steps ke rounds 0, 4 aur 12 par shuru hote hain. Step 4 round 1 mein aa chuka hai, jiski choti 2 + 8 · 0.5 = 6 hai.

## Samasya samjho

- Round ka pehla step choti par hai; aakhri step `low` se thoda upar hai.
- `mult` 1 ka matlab hai ki sab rounds barabar lambe hain.
- Pooche gaye steps kisi bhi kram mein aate hain.

> **Note:** Upar ki uchhal training ko kharab ghaati se nikalne mein madad karti hai, aur lambe rounds use baad mein theherne ka samay dete hain.

## Hal tak pahuncho

### Example 1: 5, 15 aur 45 steps ke rounds

`first` 5 aur `mult` 3 ho to rounds 0, 5, 20 aur 65 par shuru hote hain. Step 19 round 1 ka aakhri step hai: 15 mein se jagah 14. Step 20 round 2 ki jagah 0 hai, wapas choti par. Ek step se sab badal jaata hai.

**Kyun ye example?** Ye do padosi dikhate hain ki kinaare par rounding ki galti chhoti galti nahi hai.

### Brute force

Ek ke baad ek round ki lambai ghatao. Badhte rounds mein ye chhota kaam hai. Ek step wale rounds aur step 10^15 par 10^15 chakkar lagenge.

### Optimal

`mult` 2 ya zyada ho to 10^15 se pehle zyada se zyada 50 rounds shuru hote hain. Lambaiyon ko poore numbers mein jodkar har round ka pehla step nikalo aur har pooche gaye step ko us sorted list mein search karo. Jagah matlab step minus uske round ka pehla step. `mult` 1 par quotient round hai aur remainder jagah.

## Code likho

Input padho, `glide_again` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log r) hai aur extra space O(q + r) hai.

Aam galti: Round ko logarithm se nikalna. log(243) / log(3) 5 se zara sa kam aata hai, isliye round 5 ka pehla step round 4 ke ant mein chala jaata hai aur use sabse bada nahi, sabse chhota rate milta hai.

**Kahan ke liye poore numbers lo, aur sirf kitna ke liye floats.**
