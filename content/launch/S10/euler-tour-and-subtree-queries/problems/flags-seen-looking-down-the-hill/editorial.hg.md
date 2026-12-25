## Samasya

**Har gaon ke liye gino ki neeche ke kitne jhande raaste ke saare jhandon se oonche hain.**

```text
Input       Output
5           3 2 1 1 1
1 1 2 2
4 6 3 8 5
```

Gaon 1 se dekhne par gaon 5 ka jhanda 5 ooncha hai, par raaste me gaon 2 ka 6 hai, to chhup jaata hai. Gaon 3 khud gaon 1 se neecha hai. Bache gaon 1, 2 aur 4.

## Samasya samjho

- `h[v]` jhande ki choti ki unchai hai, to unchaiyan seedhe compare hoti hain.
- Barabar ooncha jhanda bhi rokta hai.
- Sirf top ka nahi, har gaon ka jawab chahiye.

> **Note:** Har gaon se alag chalne par wahi kaam baar baar hota hai. Ek jhande ki taraf se socho.

## Hal tak pahuncho

### Example 1: ek chhoti line

Line 1, 2, 3 lo, heights 3, 1, 2. Jhanda 2 gaon 1 se rukta hai, to gaon 1 se 1 ghatao. Jhanda 3 bhi gaon 1 se rukta hai. Values -1, 1, 1 hain aur subtree sum 1, 2, 1. Gaon 2 se jhande 2 aur 3 dono dikhte hain.

**Kyun ye example?** Gaon 3, 1 se chhupa hai par 2 se dikhta hai, yahin blocker ka asar samajh aata hai.

### Brute force

Har gaon se uske subtree me chalo aur ab tak ka sabse ooncha jhanda rakho. 50000 gaon ki line me billion se zyada steps lagte hain.

### Optimal

Jhande u ke liye g wo sabse paas ka upar wala gaon hai jiska jhanda kam se kam utna ooncha ho. v par khade mehmaan ko u tabhi dikhta hai jab v, u se upar ki line par ho aur g ke strictly neeche. To u ko u se g ke theek neeche tak ke har gaon me 1 jodna hai. u par +1 aur g par -1 rakho, phir subtree sum lo. g ke liye path ko aisi stack me rakho jisme unchai kabhi badhti nahi, aur usme binary search karo. Gaon se lautte waqt wo ek entry wapas rakho jo aapne overwrite ki thi.

## Code likho

Input padho, `seenFlags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flags-seen-looking-down-the-hi-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf parent se compare karna. Bahut upar ka jhanda bhi chhupa sakta hai.

**Jab har start point ka jawab chahiye, to poochho ki har item kin start points me ginta hai.**
