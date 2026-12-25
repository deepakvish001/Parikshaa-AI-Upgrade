## Samasya

**Badalti hui innings ko kaise rakhein ki sabse achhi jaldi nikal sake?**

```text
Input            Output
5                anil
add ravi 40 30   ravi
add anil 55 50
add zoya 12 9
take
take
```

Pehle sample mein runs 40, 55 aur 12 hain. Do take do sabse bade dete hain, pehle anil phir ravi.

## Samasya samjho

- Zyada runs achhe hain, par kam balls achhi hain: dono keys ulti dishaon mein hain.
- Naam tabhi faisla karta hai jab dono numbers barabar hon.

> **Note:** khaali board normal case hai, wahan `take` `null` return karta hai.

## Hal tak pahuncho

### Example 1: ek key upar, ek key neeche

`amit 20 15`, phir `bala 20 10`, phir `chetan 8 4` lagao. Reversed runs key amit aur bala ko chetan se aage rakhti hai. amit aur bala ke beech balls key, jo reversed nahi hai, bala ko pehle rakhti hai. To teen take dete hain bala, amit, chetan.

**Kyun ye example?** isme dono dishayein chahiye, isliye galat jagah laga ek `reversed()` turant dikh jaata hai.

### Brute force

Saari innings list mein rakho aur har take par sabse achhi dhoondo. 80000 commands par ye karodon comparisons hain, bahut slow.

### Optimal

`PriorityQueue` apne comparator ke hisaab se sabse chhota item head par rakhti hai, isliye "achha" ko "chhota" banao. `Comparator.comparingInt(runs)` se shuru karo aur turant `reversed()` lagao: ab zyada runs chhota gina jaata hai. Phir `thenComparingInt(balls)` aur `thenComparing(name)` jodo, jo seedhi disha mein chalte hain. `offer` aur `poll` size ke logarithm mein hote hain, aur khaali queue par `poll` `null` deta hai, jo `take` ko chahiye. Jis lambda ke baad `.reversed()` aata hai usme parameter ka type likho, `(Innings x)`, warna compiler samajh nahi paata.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `comparingInt(runs).thenComparingInt(balls).reversed()` likhna. Ye balls ko bhi ulta kar deta hai, to dheema batter tie jeet jaata hai.

**`reversed()` apne se pehle ki poori chain ulti karta hai, sirf aakhri key nahi.**
