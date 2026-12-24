## Samasya

**Equalizer presets save karo aur kisi bhi purane preset me kisi bhi slider ka level batao.**

```text
Input   Output
3 6     0
M 1 5   0
S       5
M 1 8   1
S       5
L 0 1   8
L 1 1
```

Preset 0 tab save hota hai jab slider 1, 5 par hai. Baad ka 8 wala move preset 1 ka hai, to dono sawaal 5 aur 8 dete hain.

## Samasya samjho

- `savePreset` saare `n` sliders ko jama deta hai, par zyadatar badle hi nahi.
- Preset numbers 0 se shuru hote hain aur sirf saved wale poochhe jaate hain.
- Save se pehle kabhi na khiska slider us me 0 hai.

> **Note:** 100000 sliders aur hazaron saves par poori copies ko arbon numbers chahiye.

## Hal tak pahuncho

### Example 1: teen saves me ek slider

Slider preset 0 se pehle 4 par jaata hai, preset 1 se pehle chhua nahi jaata, aur preset 2 se pehle 9 par jaata hai. Uski list (0, 4), (2, 9) hai. Preset 1 ko (0, 4) milta hai, to level 4.

**Kyun ye example?** Preset 1 ki apni koi entry nahi, isse dikhta hai ki pehle wali aakhri entry dhoondhni padti hai.

### Brute force

Har move ek list me rakho aur poochhe gaye save par note ki length tak dobara chalao. Har sawaal utne steps leta hai jitne moves the.

### Optimal

Ab tak ke saves gino. Move slider ki apni list me (wo ginti, level) likhta hai; usi save se pehle doosra move aakhri entry ko badal deta hai. Sawaal list me wo aakhri entry binary search karta hai jiski ginti preset se badi nahi.

## Code likho

Ek `Equalizer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:equalizer-saved-presets-run]]

Time complexity O(n + q log q) hai aur extra space O(n + q) hai.

Aam galti: ek save se pehle ke do moves me se pehla rakhna. Preset me save ke pal wala level dikhna chahiye.

**Kya badla aur kab, wo rakho, har cheez ki copy nahi.**
