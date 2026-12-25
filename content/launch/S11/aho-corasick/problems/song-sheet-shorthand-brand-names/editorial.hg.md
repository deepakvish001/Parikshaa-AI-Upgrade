## Samasya

**Parts ke jod se diye gaane me list ke words ki saari occurrences gino.**

```text
Input   Output
5 2     4
0 a
0 b
1 2
3 3
4 1
aba
b
```

Part 5 `ababa` hai. Usme `aba` jagah 1 aur 3 par hai, aur `b` jagah 2 aur 4 par, to total 4 hai.

## Samasya samjho

- Part sirf pehle wale parts se banta hai, isliye parts ko kram se process kar sakte hain.
- Gaane me itne letters ho sakte hain ki use kabhi poora likha nahi ja sakta.
- List me do baar likha word do baar ginta hai.

> **Note:** Har part ek machine jaisa hai: kisi state me andar jaate ho, kisi state me bahar aate ho, aur raaste me kuch matches milte hain.

## Hal tak pahuncho

### Example 1: ek jod jo match banata hai

Part 1 `n`, part 2 `a`, part 3 = `n` phir `a`, aur part 4 = part 3 do baar, yaani `nana`. Word `an` ke saath parts 1 se 3 me koi match nahi. Doosri baar part 3 me ghuste waqt matcher ko `a` yaad hai, to `n` se `an` poora hota hai. Count 1 hai.

**Kyun ye example?** Ek hi match jod ke aar-paar hai, jise har part ko alag ginne wala tareeka chhod deta hai.

### Brute force

Har part likho aur gaane me dhoondo. Length har part par double ho sakti hai, to 60 parts ke baad memory me kuch nahi samata.

### Optimal

Words ka automaton banao, aur har state ke liye wo words gino jo uske suffix hain, repeats samet. Matcher sirf state yaad rakhta hai, isliye part ko states par do arrays poori tarah batate hain: bahar aate waqt ki state aur andar ke matches. Ek letter automaton ka ek step deta hai. x aur y se bane part ke liye state q se x padho, phir jis state me x khatam hua wahan se y padho, aur dono counts modulo 1000000007 jodo. Jawab start state se part s ka count hai.

## Code likho

Input padho, `countInSong` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:song-sheet-shorthand-brand-nam-run]]

Time complexity O(26 · L + s · L), L is the total length of the words hai aur extra space O(s · L) hai.

Aam galti: dono parts ke counts aise jodna jaise har ek naye sire se shuru hua ho. Isse jod ke aar-paar wala har word kho jaata hai.

**Jab text jod kar banta hai, to rakho ki har tukda har state ke saath kya karta hai.**
