## Samasya

**Zyada se zyada k teer badlo taaki sabse zyada transformers loops par ho.**

```text
Input           Output
7 2             6
2 1 1 3 4 4 2
```

Transformer 1 aur 2 loop banate hain. Baaki usme jaate hain, aur sabse lamba raasta 5, 4, 3 hai jisme teen transformer hain. Agli sabse achchhi alag chain me ek transformer hai.

## Samasya samjho

- Har transformer ki ek line hai, to tasveer loops aur unme latke trees ki hai.
- Safe matlab saare badlaav ke baad loop par hona.
- Zyada se zyada `k` lines badal sakte ho, kam bhi chalega.

> **Note:** Loop wale transformer ki line badalne ki zaroorat nahi, kyunki loop pehle se safe hai.

## Hal tak pahuncho

### Example 1: ek fork wala tree

to = 1, 1, 2, 3, 2 aur k = 2 lo. Transformer 1 khud par loop hai. Uske neeche 2 ki do branches hain: do transformers wali 3, 4 aur akela 5. Sabse lambi chain 4, 3, 2 hai aur agli sirf 5. Do badlaav se saare 5 transformer safe ho jaate hain.

**Kyun ye example?** Dono branches transformer 2 share karti hain, to unki lambai seedhe jod nahi sakte.

### Brute force

Lines aur targets ka har chunaav try karo. n = 100 aur k = 3 par bhi 10^11 se zyada cases hain.

### Optimal

Ek badli line se bana naya loop naye target se purani lines par chalte hue badle transformer tak jaata hai, to uske naye member tree ki ek seedhi upar jaati chain hain. Kai badlaav ho to naye member zyada se zyada k alag chains me aate hain. Aisa har set ban sakta hai: har chain ke upar wale ko uske neeche wale par point karo. To k alag chains chahiye jinka total size sabse bada ho. Trees ko leaves se chheelo aur har transformer par sirf sabse lambi child chain aage badhao. Baaki chains wahin khatam. k sabse lambi lo aur loop transformers jodo.

## Code likho

Input padho, `mostOnLoops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rewire-k-lines-most-transforme-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: k sabse gehre leaves ki depth jodna, jisse common transformers baar-baar gine jaate hain.

**Alag seedhi chains greedy se chunte hain: sabse lambi branch pehle.**
