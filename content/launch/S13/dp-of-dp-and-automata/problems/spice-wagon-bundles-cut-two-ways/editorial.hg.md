## Samasya

**`n` letters ki wo rows gino jo list ke words me kam se kam do tareekon se tootti hain.**

```text
Input   Output
3 3     4
ab
a
b
```

Row ka doosra cut tabhi hota hai jab usme `ab` ho. Aath me se chaar rows me hai.

## Samasya samjho

- Jawab rows ginta hai, cuts nahi.
- Jo letter kisi bundle me nahi hai wo kabhi kaam nahi aata.

> **Note:** Har adhoora bundle ab tak padhi row ka aakhri hissa hai, to sabse lamba wala tay karta hai ki aur kaun se ho sakte hain.

## Hal tak pahuncho

### Example 1: bundles `a`, `aa` aur row `aaa`

Ek bori ke baad: 1 tareeka, aur `aa` khula hai. Do ke baad: `a` + `a` ya `aa`, to 2 tareeke, aur `aa` 1 tareeke ke saath khula hai. Teen ke baad 1 + 2 = 3 tareeke hain, jo 2 rakhe jaate hain.

**Kyun ye example?** Isse dikhta hai ki khule bundle ke andar ke tareeke kyun zaroori hain.

### Brute force

Rows 3^500 tak hain, to unhe likhna namumkin hai.

### Optimal

Row ko left se right padho. Sirf ek table maayne rakhti hai: khule bundle ke har trie node ke liye tareekon ki ginti, aur root par wo tareeke jinme kuch khula nahi. Sab kuch 2 par cap karo. Ek letter har entry ko uske child par le jaata hai, aur poora hua word apne tareeke root me bhi jodta hai. Pehli table se search karo, har nayi table ko number do, phir rows ki ginti ko in moves par `n` baar aage badhao.

## Code likho

Input padho, `twoWayRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-wagon-bundles-cut-two-wa-run]]

Time complexity O(S · T + S · n), S is the number of reachable states and T the number of trie nodes hai aur extra space O(S · T) hai.

Aam galti: cap bhool jaana, jisse tables kabhi khatam nahi hoti.

**Jab andar wala DP chhota ho, to uski poori table ko bahar ki state banao.**
