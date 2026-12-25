## Samasya

**Do stalls ke beech bina stall repeat wali sabse lambi walk ke bahut saare sawaalon ka jawab do.**

```text
Input   Output
5 5 4   9
1 2 3   9
2 3 4   1
3 1 5   10
3 4 2
4 5 1
1 2
1 4
4 5
1 5
```

Pehle sample me stalls 1, 2, 3 ka ek hi loop hai. 1 se 2 tak lambe raaste se jaane par 5 aur 4 length wali lanes lagti hain.

## Samasya samjho

- Har lane zyada se zyada ek loop me hai, to blocks ya to akeli lanes hain ya simple loops.
- Walk ke paas choice sirf loop ke andar hai: clockwise ya doosri taraf.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Jo walk kisi block se nikal gayi wo usme wapas nahi aa sakti, to wo kin blocks se guzregi ye dono ends se tay hai.

## Hal tak pahuncho

### Example 1: ek square aur ek poonchh

Loop 1, 2, 3, 4 lo jiski lengths 2, 3, 4, 10 hain, aur 3 se 5 tak 1 length ki lane. 2 se 5 ke liye 2 se 3 tak sabse lamba raasta chahiye: seedhi lane 3 deti hai, doosri taraf 2 + 10 + 4 = 16. Phir 1 jodo, to jawab 17 hai.

**Kyun ye example?** Lamba arc wahi hai jisme zyada length hai, aur use baaki cheezein dekhe bina chuna jaata hai.

### Brute force

Bina repeat wali har walk search karo. Loops ki chain me har loop par walks double hoti hain, to ginti phat jaati hai.

### Optimal

Ek depth-first search chalao. Back lane loop band karti hai, aur search depths se loop ki length aur har stall ki position milti hai. Stall 1 ko root banao: har stall apne block ke entry stall tak ka lamba arc us stall ke total me jodkar rakhta hai. Parade ke liye lowest common stall ke theek neeche tak chadho. Agar dono ek hi loop me hain, to unhe positions ke beech ke lambe arc se jodo. Warna common stall ka total do baar ghatao.

## Code likho

Input padho, `longestWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-parade-walk-between-tw-run]]

Time complexity O(m + (n + q) log n) hai aur extra space O(n log n + m) hai.

Aam galti: hamesha lowest common stall tak ke totals use karna. Jab dono sides uske neeche ek hi loop me ghusti hain, to walk ko unhe loop ke andar jodna hota hai.

**Cactus me har block ka faisla alag hota hai, siwaye wahan jahan dono sides milti hain.**
