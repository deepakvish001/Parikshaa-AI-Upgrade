## Samasya

**Wo kam se kam strokes batao jo `a` ko `b` bana dein.**

```text
Input    Output
halwa    1
haluwa
```

`halwa` aur `haluwa` me bas `u` ka antar hai, to ek letter jodna kaafi hai.

## Samasya samjho

- Teen strokes hain: badalna, jodna aur hatana.
- Har stroke ka daam 1 hai; barabar letters ka kuch nahi.
- Jawab badi lambaai se zyada nahi hota.

> **Note:** Khaali shabd wali row aur column zero nahi hain: wo jodne ya hatane wale letters ginti hain.

## Hal tak pahuncho

### Example 1: ek badlav aur ek hatana

`poha` se `pua` lo. `p` rakho, `o` ko `u` banao, `h` hatao, aur `a` rakho. Kul 2 strokes, jabki barabar jagahon par letters teen baar alag dikhte hain.

**Kyun ye example?** Isse dikhta hai ki ek letter hatane se baad wale letters phir line me aa jaate hain.

### Brute force

Jab pehle letters alag hon, baaki par teeno strokes aazmao. Choices ka ped 3 ki power n ki tarah badhta hai, jo 1000 letters par namumkin hai.

### Optimal

Do shuruaaton ka jawab sirf chhoti shuruaaton par tikta hai. Aakhri letters barabar hon to aur kuch nahi lagta. Warna badalne, hatane aur jodne me se best me 1 jodo. Table row by row bharo aur sirf ek pichhli row rakho.

## Code likho

Input padho, `fewestFixes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:recipe-card-fewest-corrections-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: pehli row aur column ko zero se shuru karna.

**State ko do prefix lambaaiyon se pehchano, to teen strokes teen padosi ban jaate hain.**
