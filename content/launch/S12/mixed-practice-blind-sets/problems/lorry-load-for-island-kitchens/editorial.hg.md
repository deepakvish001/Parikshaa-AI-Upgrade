## Samasya

**Crates ka sabse chhota hissa batao jo har kitchen ko uske kaam ke crates ki ginti de sake.**

```text
Input       Output
5 2         3
2 1
3 0 1 3 2
```

Kitchens ko kul 3 crates chahiye, aur aakhri teen crates 2 aur 1 me bant jaate hain, to jawab 3 hai.

## Samasya samjho

- Crate ke number ka bit `j - 1` batata hai ki kitchen `j` use le sakti hai ya nahi.
- Ek crate sirf ek kitchen ko jaata hai.
- Hisse me crates jodne se kabhi nuksaan nahi, to test tez ho to sliding window lagti hai.

> **Note:** Crate dekhte hi uska maalik tay kar dena jaal hai: baad ka crate doosri choice ko behtar bana sakta hai.

## Hal tak pahuncho

### Example 1: ek waada do baar

Do kitchens lo jinhe 1-1 chahiye, aur ek hissa jisme ek hi crate hai jo dono ke kaam ka hai. Har kitchen akeli ek crate dekhti hai, jo kaafi lagta hai. Saath me unhe 2 chahiye aur dikhta sirf 1 hai.

**Kyun ye example?** Isse dikhta hai ki sirf akeli kitchens nahi, unke groups bhi check karne padte hain.

### Brute force

Har hissa aur uske crates baantne ka har tareeka try karo. Tareekon ki ginti exponentially badhti hai.

### Optimal

Hall's condition kehti hai ki crates tabhi bant sakte hain jab kitchens ke har group ke paas unki total zaroorat jitne kaam ke crates hon. `m` zyada se zyada 4 hai, to sirf 15 groups hain. Window ke liye har group ka ek counter rakho. Crate jodne ya hataane se un groups ke counters badalte hain jinke wo kaam ka hai. Gino kitne groups abhi kam hain; jab tak zero hai, length note karo aur left crate hatao.

## Code likho

Input padho, `shortestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lorry-load-for-island-kitchens-run]]

Time complexity O(n · 2^m) hai aur extra space O(2^m) hai.

Aam galti: sirf akeli kitchens check karna, ya crate pehli maangne wali kitchen ko de dena.

**Kam buyers aur flexible items: har group check karo, aur window slide karo.**
