## Samasya

**Nikalo ki quiz, seeds, unki jodi, questions aur baaki cheezein scores ke phailaav mein kitna jodti hain, aur budget aise baanto ki mean sabse exact ho.**

```text
Input          Output
2              85.000000000000 0.000000000000 -2.000000000000 -1.000000000000 4.000000000000
2 2 2          4.716990566028 4 1 1
10 10 1 1 60   -20.166666666667 -2.333333333333 4.500000000000 65.500000000000 0.583333333333
70 74          2.433371384786 2 1 9
72 72
60 58
58 60
2 2 3
20 5 2 1 100
50 60 70
52 63 71
54 58 66
51 57 63
```

Case 1 mein do quiz ke means 72 aur 59 hain, bahut door, jabki seeds ek jaise hain. Zyada seeds ya questions unhi do quiz ko aur exact karte, isliye split mein bahut se quiz, ek seed aur ek question hai.

## Samasya samjho

- Saare seeds wahi questions karte hain, isliye questions ki kharab kismat har seed par padti hai.
- Negative estimate ka matlab hai ki table us part ka koi nishaan nahi dikhati.
- Negative number report karo, par plan 0 se banao.

> **Note:** Teen seeds aur hazaaron questions ke saath, saare scores ki ginti ke root se bhaag dene wala error bar bahut chhota nikalta hai.

## Hal tak pahuncho

### Example 1: do quiz, do seeds, do questions

Maan lo paanch quotients 100, 12, 8, 5 aur 3 hain. Baaki 3 hai. Questions: (5 − 3) / 2 = 1. Jodi: (8 − 3) / 2 = 2.5. Seeds: (12 − 8) / 4 = 1. Quiz: (100 − 8 − 5 + 3) / 4 = 22.5. 4 quiz, 2 seeds aur 1 question ke saath squared error 22.5/4 + 1/2 + 2.5/8 + 1/4 + 3/8 = 7.0625 hai, error 2.66.

**Kyun ye example?** Ye dikhata hai ki 3 wapas kyun juda: 8 aur 5 dono mein wo pehle se hai.

### Brute force

Seedhe loops sums dete hain. Plan quiz, seeds aur questions ki har ginti aazmata hai; hazaaron ke saath ye bahut zyada splits hain.

### Optimal

Har term unhi sums mein rehta hai jo use dekh sakte hain. Quotient mein variance utni baar ginta hai jitne scores uski ek hi copy baantte hain: quiz ko S·I scores, question ko S, jodi ko I. Baaki paanchve mein akela hai, isliye wahan se solve karo. Plan mein mean quiz term ki D' copies ka average leta hai, seed term ki S', jodi ki D'·S', question ki D'·I' aur baaki ki D'·S'·I'. Koi variance negative nahi ginta, isliye zyada questions kabhi nuksaan nahi karte: har D' aur S' ke liye sabse bada I' lo jo budget mein aaye, saare S' ek saath.

## Code likho

Input padho, `best_split` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(D S I + (budget / quiz) · (budget / seed)) hai aur extra space O(D S I + budget / seed) hai.

Aam galti: Saare scores ki ginti se bhaag dena. Ek seed ke das hazaar jawab phir bhi ek hi seed hain.

**Jo badalta hai wo zyada khareedo, jo sasta hai wo nahi.**
