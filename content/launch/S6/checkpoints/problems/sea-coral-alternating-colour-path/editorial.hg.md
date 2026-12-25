## Samasya

**Bina repeat ke sabse lamba walk batao jisme padosi buds ka rang hamesha alag ho.**

```text
Input       Output
6           5
abbaba
1 1 2 2 3
```

Walk 4, 2, 1, 3, 6 ke rang a, b, a, b, a hain, to isme 5 buds hain.

## Samasya samjho

- Bud `i` ka rang string ki position `i` par hai.
- Barabar rang wali edge kabhi use nahi hoti.
- Akela ek bud bhi length 1 ka walk hai.

> **Note:** Parents ke number chhote hain, to n se 2 tak ka loop har parent se pehle uske bachche nipta deta hai.

## Hal tak pahuncho

### Example 1: ek fork

Rang `abaa` aur parents 1, 1, 2 lo. Bud 4, bud 2 se alag hai, to 2 ka down 2 hai. Bud 3 ka rang bud 1 jaisa hai, to chhoda. Bud 2, bud 1 se alag hai, to best 3 hai.

**Kyun ye example?** Isse dikhta hai ki same rang wala bachcha parent ko kuch nahi deta.

### Brute force

Har bud se search karo aur sabse lambi doori rakho. 100000 buds par ye arabon steps ho sakte hain.

### Optimal

`down[x]` rakho, x se neeche ka sabse lamba walk. Aakhri bud se bud 2 tak chalo. Bachcha parent se alag ho to pehle parent ke abhi wale walk ko bachche wale se jodne ki koshish karo, phir parent update karo. Is order se dono hisse alag bachchon se aate hain.

## Code likho

Input padho, `longestSwim` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sea-coral-alternating-colour-p-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: purani value padhne se pehle parent update karna, jisse bachcha do baar gina jaata hai.

**Sabse lamba path do neeche wale paths hain jo sabse upar wale node par milte hain.**
