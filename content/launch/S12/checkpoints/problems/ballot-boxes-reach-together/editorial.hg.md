## Samasya

**Sabse kam jode gaye minutes me har booth ka box ek hi minute par pahunchao.**

```text
Input    Output
4        3
1 5 0
1 1 0
3 1 10
```

Jagah 2 wala raasta 5 minute leta hai. 3 aur 4 wala 2 minute, aur jagah 3 ki road dheemi nahi ho sakti, isliye 3 minute jagah 4 wali road par jaate hain.

## Samasya samjho

- Jode gaye minutes road ke hisaab se gine jaate hain, box ke hisaab se nahi.
- Tree me upar joda gaya minute ek saath kai booths ko late karta hai.
- Cap `c` ki wajah se kaam namumkin bhi ho sakta hai.

> **Note:** Time booths se naapo: jagah minute `x` par taiyaar hai agar uske neeche ka har booth theek `x` minute door hai.

## Hal tak pahuncho

### Example 1: ek junction jise parent ke liye rukna padta hai

Office ka ek booth 9 minute door hai aur ek junction 2 minute ki road par hai jiska cap 1 hai. Junction ke do booths 1-1 minute door hain, bade cap wali roads par. Use 6 ya baad me taiyaar hona hai, isliye dono booth roads ko 5 minute aur upar wali road ko 1 minute milta hai. Total 11 hai.

**Kyun ye example?** Junction ka apna sabse pehla minute 1 hai, phir bhi use 6 chunna padta hai. Jo solution child ko kabhi upar nahi uthata, wo -1 bolta hai.

### Brute force

Har road par jode gaye minutes ki har value try karo. Choices road dar road multiply hoti hain, isliye ye sirf thodi roads par chalta hai.

### Optimal

Har jagah ke liye `[low, high]` rakho, yaani possible common minutes. Booth ka `[0, 0]` hai. Junction ka `low = max(low child + t)` aur `high = min(high child + t + c)`; agar `low > high` to jawab -1. Phir neeche chalo: office apna `low` leta hai. Child `max(low, parent - t - c)` leta hai: upar ka intezaar zyada booths me share hota hai, isliye child tabhi rukta hai jab upar wali road baaki cover na kar sake.

## Code likho

Input padho, `extraMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ballot-boxes-reach-together-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har child ko uske apne sabse pehle minute par fix karna aur phir upar wali road ka cap check karna.

**Pehle neeche se upar possible cheezein nikalo, phir upar se neeche chuno aur delay root ki taraf rakho.**
