## Samasya

**Jodon ki list ko pehle rok do, ek baar height se aur ek baar groups ki ginti se, aur har call ka group batao.**

```text
Input      Output
2          0 1 2 1 0
5 2.50 3   0 1 2 1 0
3 1 1.00   0
0 4 2.50   0
5 2 4.00
7 6 6.00
1 0.00 1
```

Do jod zyada se zyada 2.5 height ke hain: 3 ke saath 1, aur 0 ke saath 4. Call 0 group 0 kholti hai, call 1 group 1, call 2 group 2, aur calls 3 aur 4 groups 1 aur 0 mein jaati hain.

## Samasya samjho

- Theek line par wala jod rakha jaata hai.
- `n` se aage ki ids pehle bane groups hain, isliye ek jod poore groups le sakta hai.
- Dono jawab ek doosre par nirbhar nahi hain.

> **Note:** Ped ek baar banta hai. Uske baad groups ki koi bhi ginti ek chhoti si walk mein mil jaati hai, isiliye log is tarah ki grouping pasand karte hain.

## Hal tak pahuncho

### Example 1: chaar calls

Jod (1, 3) height 1 par, (0, 2) height 2 par, (4, 5) height 5 par. `k` 2 ho to pehle do jod rehte hain. Group 5 apna naam 0 aur 2 ko deta hai, group 4 apna naam 1 aur 3 ko. Pehli baar dikhne ke kram se numbers 0, 1, 0, 1 hain.

**Kyun ye example?** Group 5 baad mein bana par usme call 0 hai, isliye sirf ids se numbers galat aate.

### Brute force

Calls ki asli lists jodo aur har call ko unmein dhoondho. 30,000 calls ki chain par lists baar baar copy hoti hain: karodon steps.

### Optimal

Heights kabhi nahi girti, isliye cut pehle kuch jod rakhta hai: line tak wale, ya `n - k`. Har group ka naam shuru mein uski apni id hai. Aakhri rakhe gaye jod se pehle tak, dono hisse jude hue group ka naam le lete hain. Hissa hamesha apne group se purana hota hai, isliye uska naam istemaal ke waqt pakka hota hai. Phir calls par ek chakkar numbers de deta hai.

## Code likho

Input padho, `cut_tree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Pehle jod se aakhri ki taraf chalna. Tab hisson ko aise group ka naam milta hai jo baad mein badal jaata hai.

**Naam ped ke upar se neeche behte hain, isliye jodon par ulta chalo.**
