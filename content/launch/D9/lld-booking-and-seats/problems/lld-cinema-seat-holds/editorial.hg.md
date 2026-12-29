## Samasya

**Seats kuch minute rakho, ek hi baar becho, aur paisa tabhi lo jab bikri ho sakti ho.**

```text
Input                    Output
10                       yes
new 10                   1
show eve                 4
seats eve silver 150 3   1
seats eve gold 300 2     till ravi 450 yes
wallet ravi 500          ok
hold eve ravi 5 2 3 4    0
pay 1 9                  5
hold eve asha 9 2 4 5    paid
free eve gold 9
pay 1 10
```

Seats 3 aur 4 ka hold 150 + 300 ka hai. Paisa minute 9 par aata hai, isliye Asha ke liye seat 4 nahi bachi, aur dobara pay karne par bina till ke `paid` milta hai.

## Samasya samjho

- Hold khula, paid ya chhoda hua hota hai, aur khule hold ka ek ant bhi hota hai.
- Seat khaali hai jab uska aakhri hold ab nahi ginta.
- Till kisi aur ka object hai; har call asli paisa hilati hai.

> **Note:** "Samay khatam" koi haalat nahi jo likhni pade. Wo haalat aur samay se nikal aati hai.

## Hal tak pahuncho

### Example 1: 4 minute ka hold

Asha minute 20 par seat 1 ko 4 minute ke liye hold karti hai. 23 par Ravi ko mana hota hai. 24 par seat khaali hai aur use mil jaati hai. Asha 25 par pay karti hai: uska apna hold khatam hai, isliye till se poochha nahi jaata, aur seat bhi uski nahi.

**Kyun ye example?** Minute 24 par kisi ne kuch nahi kiya, phir bhi seat badal gayi.

### Brute force

Har seat par free, held ya sold likho aur har call se pehle saare holds par chalkar purane saaf karo. Ye tab tak chalta hai jab tak koi method ye chalna na bhoole.

### Optimal

`Hold` jawab deta hai, `isOpen(now)` aur `blocks(now)`. Seat sirf apne aakhri hold ko dikhati hai. `Cinema` ek bhi seat lene se pehle sab dekhta hai, aur `pay` mein till se ant mein poochta hai, `unknown`, `paid` aur `over` ke baad.

```text
  «interface»
     Till <------------- Cinema ------------> Show
  charge(who, amount)   hold, pay      0..*   its seats: kind, price
     ^                  release, free         isFree, price, take
     |                    |                     |
  the program's           | 0..*                | a seat's last one
  (writes calls down)     +-------> Hold <------+
                             who, seats, until, state
                             isOpen(now), blocks(now)
```

## Code likho

Ek `Cinema` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) to hold or pay, O(s) to list s seats hai aur extra space O(seats + all held seats) hai.

Aam galti: Pehle paisa lena aur hold baad mein dekhna. Customer de chuka hai, jawab `over` hai, aur kisi ko paisa lautana padega.

**Jo wapas nahi ho sakta wo sabse ant mein karo, har jaanch ke baad.**
