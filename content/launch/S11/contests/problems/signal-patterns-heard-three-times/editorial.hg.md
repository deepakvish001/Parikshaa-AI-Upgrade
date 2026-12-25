## Samasya

**s ke wo alag tukde gino jinki teen copies bina shared position ke ban sakein.**

```text
Input     Output
abababa   4
```

abababa me a aur b kaafi baar aate hain. ab 0, 2 aur 4 se shuru hota hai, aur ba 1, 3 aur 5 se. aba 0, 2 aur 4 se shuru hota hai, jo overlap karte hain, aur isse lamba kuch nahi chalta.

## Samasya samjho

- Length L ki copy jo x se shuru ho, positions x se x + L - 1 tak leti hai.
- Teen copies tab overlap nahi karti jab unki starts ek ke baad ek kam se kam L door hon.
- Har pattern ek hi baar ginte hain, chahe wo kitni bhi baar aaye.

> **Note:** Teen copies chunte waqt sabse pehli aur sabse aakhri occurrence hamesha le sakte ho. Copy ko bahar ki taraf le jaane se kabhi overlap nahi banta.

## Hal tak pahuncho

### Example 1: beech se hati hui copy

Maan lo pattern 0, 3 aur 20 se shuru hota hai. Beech 10 hai. Doosri start sirf 3 hai, to sabse lambi saaf length min(3, 17) = 3 hai. Span ka aadha galti se 10 de deta.

**Kyun ye example?** Isse dikhta hai ki sirf pehli aur aakhri nahi, teesri copy ki jagah bhi maayne rakhti hai.

### Brute force

Har tukda lo aur left se right greedy se copies jodo. 50000 letters par lagbhag 1.25 billion tukde hain, bahut zyada.

### Optimal

Suffixes sort karo aur padosiyon ka common prefix nikaalo. Har maximal range, jisme common prefix kam se kam d ho, parent ki length plus 1 se d tak ke saare patterns ko darshati hai, aur unki starts ka set ek hi hai. In ranges par stack se chalo. Jis range me kam se kam teen starts hon, pehli aur aakhri start lo, merge sort tree se unke beech ke theek neeche aur theek upar wali start dhoondo, aur sabse lambi saaf length nikaalo. Range ki jitni lengths us se aage nahi jaati, unhe jodo.

## Code likho

Input padho, `cleanPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signal-patterns-heard-three-ti-run]]

Time complexity O(n log^2 n) hai aur extra space O(n log n) hai.

Aam galti: maan lena ki ek copy theek beech me hoti hai, ya range ki har start scan karna, jo ek hi letter wale signal par quadratic hai.

**Do bahari copies fix karo, phir sirf beech ke sabse paas wali start maayne rakhti hai.**
