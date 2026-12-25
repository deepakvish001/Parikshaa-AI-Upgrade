## Samasya

**Wo link batao jise hatane par network phir branching line ban jaye.**

```text
Input   Output
5       5 4
1 2
1 3
2 4
3 5
5 4
```

Sirf station 4 me do aane wale links hain, to unme se ek hatana hoga. 5 4 ke bina baaki links me koi loop nahi.

## Samasya samjho

- Branching line me head ko chhodkar har station me ek aane wala link hota hai.
- Extra link ya to kisi station ko doosra aane wala link deta hai, ya head me aakar loop banata hai.
- Wo dono bhi kar sakta hai: doosra parent aur loop.

> **Note:** Kaam karne wale links me list me sabse baad wala jeetta hai.

## Hal tak pahuncho

### Example 1: mushkil case

Links `2 3`, `3 2`, `1 2` lo. Station 2 ke parents 3 aur 1 hain. Baad wala link `1 2` alag rakho. Baaki do pehle hi 2 aur 3 ke beech loop banate hain, yaani loop pehle parent ki taraf hai. `3 2` hatao.

**Kyun ye example?** Yahan baad wala parent hatane se loop waisa hi reh jaata.

### Brute force

Aakhri se shuru karke har link hatao aur poora network check karo. Ye 60000 links ke 60000 checks hain.

### Optimal

Do aane wale links wala station dhoondho aur pehle aur baad wala link note karo. Ab baad wale ko chhodkar saare links ke siron ko union find se jodo. Agar koi link pehle se ek group ke do stations jode, to loop hai: doosra parent ho to pehla link doshi hai; na ho to yahi band karne wala link loop me list ka aakhri link hai. Loop na bane to baad wala link jawab hai.

## Code likho

Input padho, `extraLink` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-one-extra-railway-link-run]]

Time complexity O(n α(n)) hai aur extra space O(n) hai.

Aam galti: loop check kiye bina hamesha baad wala aane wala link hatana.

**Jo toota hai uske hisaab se cases banao: do parent, loop, ya dono.**
