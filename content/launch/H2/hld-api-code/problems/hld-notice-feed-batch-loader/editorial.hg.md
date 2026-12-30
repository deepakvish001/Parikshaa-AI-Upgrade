## Samasya

**Ek tick ke asks jama karo, har alag key ko zyada se zyada `limit` ki calls me ek baar bhejo, aur har ask ko maange gaye kram me jawab do.**

```text
Input           Output
11              call p9 p4
2               call p5
set p4 Kavita   n1 Zoya
set p7 Harish   n2 Kavita
set p9 Zoya     n3 Zoya
ask n1 p9       n4 unknown
ask n2 p4       call p7
ask n3 p9 p7    n3 Harish
ask n4 p5
tick
tick
tick
```

`p9`, `p4` aur `p5` teen keys hain, isliye 2 ki limit par do calls hain. `p5` register me nahi hai aur `unknown` deti hai. `p7` ek reply ke andar se maangi gayi hai aur ek tick rukti hai.

## Samasya samjho

- 40 notices ka feed apne aap 40 calls karta, zyadatar unhi thode se logon ke liye.
- Register na tumhare kram ka vaada karta hai, na har key ki row ka.
- `None` aur `FAILED` alag khabar hain: aisa koi vyakti nahi, ya abhi pata nahi.

> **Note:** Loader tick ke pehle ask ko thoda rokta hai taaki baaki uske saath jaa sakein.

## Hal tak pahuncho

### Example 1: beech me ek row nahi hai

Keys `k3`, `k1`, `k2` hain aur limit 5. Register `(k2, Uma)` aur `(k3, Ravi)` lautata hai. Dictionary me `k3` se Ravi milta hai, `k1` se kuch nahi yaani `None`, aur `k2` se Uma.

**Kyun ye example?** Jagah se milate to `k3` ko Uma aur `k1` ko Ravi milta: do galat naam aur koi error nahi.

### Brute force

Har ask ke liye alag keys ki list me dhoondho. Ek tick me 2000 asks par 40 lakh tak kadam, aur key wali table ka seedha vichaar chhup jaata hai.

### Optimal

Koi bhi call karne se pehle asks ki list uthao aur uski jagah khaali list chhod do. Har key ko uski pehli jagah par rakho, keys ko `limit` ke tukdon me kaato, aur saari rows ek dictionary me daalo. Phir asks par chalo aur har ek ko uski key se jawab do. Fail hua tukda sirf apni keys me `FAILED` bharta hai.

## Code likho

Ek `Loader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a) per tick for a asks hai aur extra space O(a) hai.

Aam galti: Replies ke baad list khaali karna. Akele asks wale saare tests pass hote hain, aur jis pehle notice ko ek naam ke baad doosra naam chahiye wo hamesha intezaar karta hai.

**Keys ek baar bhejo, jawab key se milao aur kabhi jagah se nahi, aur jawab dene se pehle tick band karo.**
