## Samasya

**Har tukde ke liye lagataar badge numbers ke runs ke size ke squares jodo.**

```text
Input         Output
6 2           17
4 6 5 1 3 4   5
1 6
4 6
```

Pehli poori line me runs hain 1 aur 3 se 6, to 1 + 16.

## Samasya samjho

- Sirf alag numbers gine jaate hain, repeats kuch nahi jodte.
- Link values ka run hai, positions ka nahi.
- Saare sawaal pehle se pata hain.

> **Note:** 3 lambai ke run ka score 9 hai, teen akele numbers se zyada.

## Hal tak pahuncho

### Example 1: ek number jo pul banata hai

7, phir 9, phir 8 jodo. Do numbers ke baad score 2 hai. Number 8 size 1 aur 1 ke links ko jodkar size 3 banata hai, to score 2 + 9 - 1 - 1 = 9 ho jaata hai.

**Kyun ye example?** Jodna bas do padosi dekhna hai; todne ke liye pata hona chahiye ki run kahan khatam hota hai.

### Brute force

Har tukde ke numbers sort karo. 30000 scouts par 30000 sawaalon me ye arabon steps hain.

### Optimal

Har run ki length uske dono siron par rakho. Number `v` jodte waqt `v - 1` aur `v + 1` ki lengths padho, naye dono siron par jod likho aur score theek karo, sab constant time me. Sawaalon ko `l` ke block, phir `r` se sort karo. Ek block ke liye daayan border sirf badhta hai. Baayan hissa block se chhota hota hai: use jodo, score padho, phir har jodne ke badle hue do cells ulte kram me wapas rakho. Ek hi block ke andar wale sawaal sirf baayein hisse se ban jaate hain.

## Code likho

Input padho, `linkScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badge-row-linked-number-groups-run]]

Time complexity O((n + q) · √n) hai aur extra space O(n) hai.

Aam galti: number ko dobara jodna kyunki doosra scout bhi wahi pehne hai.

**Jab hatana mushkil ho, to kaam aise lagao ki sirf undo karna pade.**
