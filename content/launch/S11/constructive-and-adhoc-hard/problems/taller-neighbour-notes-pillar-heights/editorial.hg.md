## Samasya

**Har position ke bade padosi se permutation wapas banao.**

```text
Input       Output
1           1 5 2 4 3
5
5 2 5 3 4
```

1 5 2 4 3 me dono note 5 height 5 wale pillar ke aas paas hain. Heights 2, 3 aur 4 bhi apne notes ke bagal me hain, aur 1 kisi note me nahi.

## Samasya samjho

- Pillar apne bagal ke kisi bhi note se bada nahi ho sakta.
- Noted height ko har us note ke bagal me khada hona hai jo use dikhata hai.
- Ek pillar zyada se zyada do notes ke bagal me hota hai, aur wo do jagah door hote hain.

> **Note:** Har entry apne pillar ko chhodti hai, to odd aur even jagahein sirf ek doosre se baat karti hain.

## Hal tak pahuncho

### Example 1: chaar pillars

Notes 4, 3, 4, 2 lo. Caps: pillar 1 ko note 2 dikhta hai, to 3. Pillar 2 ko notes 1 aur 3, to 4. Pillar 3 ko notes 2 aur 4, to 2. Pillar 4 ko note 3, to 4. Height 4 jagah 1 aur 3 par noted hai, to wo pillar 2 par. Height 3 ko note 2 ke bagal me cap 3 wala pillar chahiye: pillar 1. Height 2 jagah 4 par noted hai, aur pillar 3 ka cap 2 hai. Height 1 pillar 4 par. Row 3 4 2 1 hai.

**Kyun ye example?** Ek height do baar noted hai, to uski ek hi jagah ban sakti hai.

### Brute force

Heights ke saare kram try karke notes check karo. Ye factorial hai.

### Optimal

`cap_i` ko pillar `i` ke bagal ka sabse chhota note maano. Notes me dikhi height `v` ko har aise note ke padosi par hona hai, to aise notes zyada se zyada do hain, do jagah door. Saath me `cap_i = v` chahiye, kyunki chhota cap use rokta hai aur bada cap matlab bagal me koi note v nahi. Har pillar ka ek hi cap hai, to do noted heights kabhi ek pillar nahi maangti, aur ek height ko do pillars jamein to unka cap same hai, koi bhi le lo. Baaki heights ko bas cap ke andar rehna hai: khaali pillars me sabse chhote cap se shuru karke sabse chhoti bachi height do. Koi fit na ho to koi kram kaam nahi karega.

## Code likho

Input padho, `restoreHeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:taller-neighbour-notes-pillar-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: noted height ko note ke bagal me rakh dena bina us pillar ke doosre note ko check kiye.

**Pehle jo forced hai use rakho, phir baaki ko upper limits ke andar bharo.**
