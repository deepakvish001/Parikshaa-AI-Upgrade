## Samasya

**Function ko kaise wrap karein ki wo sirf pehli call par chale?**

```text
Input    Output
2 3      140 1
10 0     140 1
1 3 50   80 2
1 9 90
2 2 40
```

Counter 1 par pehla press `140` nikalta hai, to ek function chala. Doosra press phir `140` deta hai. Phir counter 2 `80` nikalta hai, aur do chal chuke hain.

## Samasya samjho

- Baad ke presses mein alag numbers ho sakte hain; unhe ignore karna hai.
- Har counter apna bill yaad rakhta hai.
- Bill `0` ya negative ho sakta hai.

> **Note:** wrapper faisla flag se karta hai, value se kabhi nahi.

## Hal tak pahuncho

### Example 1: muft ki plate

Ek counter ka charge `100` hai. Pehle press mein `25` wali `4` plates hain, to bill `0` hai. Wrapper `done` ko `true` karta hai aur `0` rakhta hai. Agle press mein `6` plates hain. `done` `true` hai, to `fn` nahi chalta aur phir `0` hi aata hai.

**Kyun ye example?** `if (!result)` jaisa check yahan billing dobara chala deta.

### Brute force

Counter number se pehle bill ki table, har hisaab se pehle check karo, to ek step per press mein wahi jawab aate hain. Par ye isliye chalta hai kyonki program counter numbers jaanta hai; wrapper kisi bhi function par chalta hai.

### Optimal

`once` ek function leta hai aur ek function return karta hai. `once` ke andar `done` ko `false` aur khali `result` banao. Return hua function `...args` leta hai. Agar `done` `false` hai, to wo `done` ko `true` karta hai, `fn(...args)` call karta hai aur jawab save karta hai. Har haal mein wo `result` return karta hai. `once` ki har call dono variables naye banati hai, isliye har counter ka apna joda hai aur bahar se koi unhe reset nahi kar sakta.

## Code likho

Input padho, `once` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: flag ko `once` ke bahar rakhna, jisse pehla counter baaki sab ko rok deta hai.

**Ye baat ki function chal chuka, uske result se alag yaad rakho.**
