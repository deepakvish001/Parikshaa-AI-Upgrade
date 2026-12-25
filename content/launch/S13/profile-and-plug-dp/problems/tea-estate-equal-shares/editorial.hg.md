## Samasya

**Saari kyaariyon ko `k` kyaariyon ke connected hisson me baanto, aur hisson ke beech ki fences sabse sasti hon.**

```text
Input   Output
2 3 3   4
...
...
1 5
4 2
6 1 3
```

3 kyaariyon ke do hisse teen tarikon se ban sakte hain. Sabse achha tarika 1, 1 aur 2 deta hai, isliye jawab 4 hai.

## Samasya samjho

- Fence ka daam sirf alag hisson ki do kyaariyon ke beech lagta hai.
- Chattaan kisi hisse me nahi hoti.
- Agar koi kyaari kisi poore hisse me nahi aa sakti, to jawab `-1` hai.

> **Note:** Daam kabhi negative nahi hote. Isse ek mushkil check hat jaata hai, jaisa steps me dikhega.

## Hal tak pahuncho

### Example 1: ek chhota U

Teen cells ki upar wali row ke dono ends par kyaariyan lo, beech me chattaan, aur neeche teen kyaariyan, k = 5. Upar ki kyaariyan size 1 ke do hisse shuru karti hain. Neeche left wali kyaari ek hisse me judti hai, ab size 2. Beech wali use 3 karti hai. Aakhri kyaari ke left me ye hissa hai aur upar doosra, aur wo dono ko jodti hai: 3 + 1 + 1 = 5. Hissa poora hai.

**Kyun ye example?** Isme do hisse ek ban jaate hain.

### Brute force

Pehli khaali kyaari ke liye har connected shape try karo. 72 kyaariyon me tarike bahut zyada hain.

### Optimal

Border state me pichhle `m` cells me se har ek ka label aur size hai. Kyaari naya hissa shuru karti hai, left wale me judti hai, upar wale me judti hai, ya dono ko jodti hai. Jo hissa border chhodta hai wo poora hona chahiye. Labels ko kram se naam do aur hash map me sirf pahunch wali states rakho. Ho sakta hai hum aise do hisson ke beech fence ka daam dein jo baad me ek ban jaate hain, par ye us fence ke bina wale plan se kabhi behtar nahi hota.

## Code likho

Input padho, `fenceCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-estate-equal-shares-run]]

Time complexity O(n · m · S · m), S is the number of reachable states (about 13000 for m = 6, k = 6) hai aur extra space O(S) hai.

Aam galti: jab left aur upar wali kyaari pehle se ek hisse me hain, tab size do baar jodna.

**Labels aur har part ka ek chhota number, isse baantne wale kai problems hal hote hain.**
