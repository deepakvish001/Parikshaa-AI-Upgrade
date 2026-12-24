## Samasya

**Kone se kone tak zyada se zyada `s` steps wali walk kitna bada gap rakh sakti hai, batao.**

```text
Input   Output
3 3 4   2
...
...
G..
```

Dono kone guard se 2 door hain, to koi walk 2 se behtar nahi. Upar aur right side wali walk 4 steps me theek 2 rakhti hai.

## Samasya samjho

- Gap deewaron ko nahi dekhta, par tumhari walk unhe paar nahi kar sakti.
- Walk ko uske sabse kharab square se parkha jaata hai.
- Lambi walk theek hai jab tak `s` steps me aa jaaye.

> **Note:** Safety aur length alag disha me kheenchte hain, aur hard limit sirf length par hai.

## Hal tak pahuncho

### Example 1: row ke beech me ek guard

5 squares ki 3 rows lo aur upar wali row ke beech me ek guard. Upar se chalne par guard aata hai, gap 0. Pehle neeche jaakar neeche se chalo to 6 steps me gap 2 rehta hai. `s = 6` par jawab 2 hai.

**Kyun ye example?** Dono walks 6 steps ki hain, aur sirf ek safe hai.

### Brute force

Har gap try karo aur walk ki length jamne tak grid par chalo. 90000 squares me ye bekaar hai.

### Optimal

Saare guard posts se ek saath breadth-first search chalakar har gap nikaalo. Fixed g ke liye sirf g ya zyada gap wale khule squares rakho aur sabse chhoti walk dhoondo. Bada g kam squares rakhta hai, to jawab par binary search hoti hai, karib 10 searches.

## Code likho

Input padho, `bestGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasure-walk-far-from-the-gua-run]]

Time complexity O(r · c · log(r + c)) hai aur extra space O(r · c) hai.

Aam galti: gap wali search me deewaron ko rokna maanna. Guards deewar ke paar sunte hain, to gap seedha naapo.

**Jab sabse chhoti value ko sabse bada banana ho, to guess karo aur check karo.**
