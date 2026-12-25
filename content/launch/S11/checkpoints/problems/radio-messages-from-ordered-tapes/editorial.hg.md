## Samasya

**Har tape se ek clip, order me jodkar, kitni alag strings banti hain.**

```text
Input   Output
2       12
ab
ab
```

Dono tapes ke clips khaali, `a`, `b` aur `ab` hain. Alag messages: khaali, `a`, `aa`, `aab`, `ab`, `aba`, `abab`, `abb`, `b`, `ba`, `bab` aur `bb`, yani kul 12.

## Samasya samjho

- Clip ek tape ka substring hai, aur khaali bhi ho sakta hai.
- Tapes apne order me use hote hain, har ek theek ek baar.
- Barabar strings ek hi message hain, kaise bhi kati hon.

> **Note:** Tapes ke clip counts ko multiply karne se kai messages baar-baar gin jaate hain.

## Hal tak pahuncho

### Example 1: do chhote tapes

Tapes `ab` aur `a` lo. Peeche se: tape 2 ka `a` se shuru hone wala ek message hai. Tape 1 par clip `a` akela, `ab` akela ya uske baad `a`, `a` ke baad `a`, aur `b` akela ya uske baad `a`. Khaali message ke saath 7 hote hain.

**Kyun ye example?** Isse dikhta hai ki akela `a` dono tapes se milta hai, aur greedy cut use ek hi baar ginta hai.

### Brute force

Saare messages ka set rakho aur agle tape ke har clip se jodo. Set clip counts ke product jaisa badhta hai, to kuch tapes ke baad hi phat jaata hai.

### Optimal

Har message ko ek hi cut do: har tape bache hisse ka sabse lamba prefix le jo us par hai. To tape i ke clip x ke baad agla letter c aisa kabhi nahi ki xc tape i par ho. Clips kahin se bhi kat sakte hain, to bacha hissa phir bhi baad wale tapes ka message hai. Tapes ko aakhri se chalao. `first[c]` baad wale tapes ke c se shuru hone wale messages ki ginti hai. Tape i ke suffix automaton me state ki value 1, plus har us letter c ka `first[c]` jiska transition nahi, plus har agle state ki value hai. Naya `first[c]` c ke baad wale state ki value hai. Tape me c na ho to `first[c]` wahi rehta hai.

## Code likho

Input padho, `countMessages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-messages-from-ordered-ta-run]]

Time complexity O(total length · log 26 + k · 26) hai aur extra space O(longest tape · 26) hai.

Aam galti: jo letters tape me nahi hain unka `first[c]` saaf kar dena. Khaali clip un messages ko bachaye rakhta hai.

**Jab kai cuts ek hi string banayein, to greedy cut chuno aur sirf usi ko gino.**
