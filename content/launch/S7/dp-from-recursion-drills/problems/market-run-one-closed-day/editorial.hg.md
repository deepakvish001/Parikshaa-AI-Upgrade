## Samasya

**Lagataar dino ke daur ka sabse bada total batao jisme zyada se zyada ek din fee dekar band ho sakta hai.**

```text
Input         Output
5 2           9
4 -1 -8 5 3
```

-8 wala din band karke paanchon din se khule dino ka 11 milta hai, fee 2 ghatakar 9.

## Samasya samjho

- Daur padosi dino se banta hai.
- Din band karne se uska number hat jaata hai aur f lagta hai.
- Daur me kam se kam ek khula din rehna chahiye.

> **Note:** State: daur ka aakhri din aur band din use hua ya nahi. Transition: aaj jodo, naye sire se shuru karo, ya aaj band karo. Base case: sirf pehla din.

## Hal tak pahuncho

### Example 1: beech me ek ghata

f = 1 aur din 2, -6, 3 lo. Shuru: plain 2, best 2. Din -6: plain -4, shut 2 − 1 = 1. Din 3: plain 3, shut 1 + 3 = 4. Best 4 hai.

**Kyun ye example?** Isse dikhta hai ki shut value ek kharab din ke paar achhi shuruaat le ja sakti hai.

### Brute force

Har shuruaat, har ant aur har band din try karo. 100000 dino par ye pahunch se bahut door hai.

### Optimal

Best daur kisi din par khatam hota hai, to har din par khatam hone wala best nikaalo. Bina band din ke wo ya to sirf aaj hai ya kal ka daur plus aaj. Ek band din ke saath, ya to kal tak use ho chuka hai aur aaj jodte hain, ya kal ke khule daur ke baad aaj band hota hai. Purana plain badalne se pehle padho.

## Code likho

Input padho, `bestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:market-run-one-closed-day-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: jawab ko 0 se shuru karna. Sirf ghate wale season ka jawab sabse chhota ghata hona chahiye.

**State me ek extra haan-ya-na ek khaas istemaal sambhal leta hai.**
