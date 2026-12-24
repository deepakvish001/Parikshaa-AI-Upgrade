## Samasya

**Ranger ka rassi wala walk chalao aur har pehli visit par rassiyon ki ginti batao.**

```text
Input   Output
5       0 1 0 2 1
2 3
4 5
0 0
0 0
0 0
```

Platform 1 pehli rassi baandhta hai aur platform 2 doosri, isliye platform 4 ko do dikhti hain. Har rassi tab khulti hai jab wo usse wapas aati hai.

## Samasya samjho

- Right raasta matlab right ladder ya rassi.
- Left ladder wale platform par do baar aate hain: pehle upar se, baad me uski rassi se.
- Jawab me sirf pehli baar gini jaati hai.

> **Note:** Ye niyam bina kisi stack ke poora tree chal lete hain. Ise Morris traversal kehte hain.

## Hal tak pahuncho

### Example 1: ek mod wali chhoti chain

1 ka left 2, aur 2 ka right 3 lo. 1 par wo 0 note karti hai, 3 se 1 tak rassi baandhti hai aur 2 par jaati hai. Platform 2 ki left ladder nahi, to wo 1 note karta hai aur wo 3 par jaati hai. Platform 3 bhi 1 note karta hai. Rassi se wo 1 par aati hai, use kholti hai aur ruk jaati hai, kyunki 1 ka right raasta nahi. Jawab: 0 1 1.

**Kyun ye example?** Rassi us platform se do kadam neeche se shuru hoti hai jahan wo wapas laati hai, isliye Q ki talash zaroori hai.

### Brute force

Bandhi rassi us platform ki hai jiske left side ke andar hum abhi hain. To jawab platform 1 se neeche ke raaste par left ladders ki ginti hai.

### Optimal

Niyam simulate karo aur ek counter rakho. Right array ki copy me rassiyan rakho. Har right ladder zyada se zyada do baar talashi jaati hai, to poora walk linear hai aur stack nahi chahiye.

## Code likho

Input padho, `ropesSeen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ranger-ropes-tied-on-first-vis-run]]

Time complexity O(n) hai aur extra space O(1) besides the answer hai.

Aam galti: current platform ki rassi baandhne ke baad counter note karna. Sawaal usse pehle ka pal poochhta hai.

**Wapas aana ho to ek temporary link stack ki jagah le sakta hai.**
