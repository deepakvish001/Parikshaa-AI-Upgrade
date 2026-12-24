## Samasya

**Har rest maante hue, zyada se zyada k heats chunkar sabse zyada points jodo.**

```text
Input   Output
4 2     13
6 1
10 2
7 0
5 0
```

Sabse bhaari heat 10 deti hai par uske baad sab band. Heats 1 aur 3, heat 1 ka rest maante hain aur 13 dete hain.

## Samasya samjho

- `0` rest matlab bilkul agli heat allowed hai.
- Cap `k` tairi hui heats ginta hai, chhodi hui nahi.
- Total 32-bit range paar kar sakta hai.

> **Note:** Rest sirf aage dekhta hai, to kisi heat ka faisla sirf baad ki heats par asar karta hai.

## Hal tak pahuncho

### Example 1: lambe rest wala mazboot opener

p = 8, 5, 5, rests 2, 0, 0 aur k = 2 lo. Heat 1 tairne se 8 aur bas. Use chhodne par heats 2 aur 3 se 10. To jawab 10 hai.

**Kyun ye example?** Isse dikhta hai ki bada pehla inaam apne se zyada mehnga pad sakta hai.

### Brute force

Zyada se zyada k heats ka har group try karo. Hazaaron heats aur pachaas swims me groups kisi machine ke bas ke nahi.

### Optimal

Heat i par j swims bachi hain. Ya chhodo, ya p_i lo aur heat i + r_i + 1 se j − 1 swims ke saath aage badho. Aage ka hisaab sirf i aur j par tika hai, to table bharo. Har swims-ginti ki ek row, aakhri heat se pehli tak, aur sirf pichhli row rakho. Ye n guna k steps hain, karib 15 lakh.

## Code likho

Input padho, `bestPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:swim-meet-heats-with-rest-run]]

Time complexity O(n·k) hai aur extra space O(n) hai.

Aam galti: sabse bade points par greedy chalna, ya 32-bit integers me jodna.

**Kitne le sakte ho, us limit se state me ek aur dimension judti hai.**
