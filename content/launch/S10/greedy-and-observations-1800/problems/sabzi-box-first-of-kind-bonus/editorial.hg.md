## Samasya

**Theek `k` packets chuno taaki score sabse bada ho, jahan har sabzi ka bonus ek baar gina jaata hai.**

```text
Input   Output
4 3 2   22
2 1 9
1 10
1 8
2 7
3 1
```

Har sabzi ke best packet ko bonus milta hai, to chaar packets 12, 8, 8 aur 10 ban jaate hain. Do sabse bade 12 aur 10 hain.

## Samasya samjho

- Sabzi `t` ka koi bhi packet box me ho to `bonus[t]` ek baar judta hai.
- Box me theek `k` packets hone chahiye.
- Values aur bonus kabhi negative nahi hote.

> **Note:** Chhoti value wala packet bhi apne bonus ki wajah se lene layak ho sakta hai.

## Hal tak pahuncho

### Example 1: ek bonus jo choice badal deta hai

`k = 2`, bonus 0 aur 10, packets (1, 6), (1, 5), (2, 1) lo. Nayi values 6, 5 aur 11 hain. Do sabse achhi 11 aur 6 hain, to score 17 hai. Do sabse keemti packets lene se sirf 11 milta hai.

**Kyun ye example?** Isse dikhta hai ki sirf value se chunna aur bonus baad me jodna galat hai.

### Brute force

`k` packets ka har set aazmao aur score nikaalo. 50000 packets me sets itne hain ki koi computer poore nahi kar sakta.

### Optimal

Ek sabzi ko dekho. Agar box me uska koi packet hai, to sabse keemti wala bhi ho sakta hai: use andar laane se bonus wahi rehta hai aur value ghatti nahi. To kisi sabzi se liye gaye packets uske best packets hote hain, aur bonus pehle ke saath hi aata hai. Bonus usi packet me jodo. Wo ab bhi apni sabzi me pehla hai, to andar ka kram nahi badalta. Ab har packet ka ek pakka number hai, aur upar ke `k` numbers hi jawab hain.

## Code likho

Input padho, `bestBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sabzi-box-first-of-kind-bonus-run]]

Time complexity O(n log n) hai aur extra space O(n + m) hai.

Aam galti: sabzi ke har packet me bonus jodna, jisse wo kai baar gina jaata hai.

**Group ka ek baar milne wala bonus us group ke best item se chipka do.**
