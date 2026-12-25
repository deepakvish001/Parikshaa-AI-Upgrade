## Samasya

**Usi array ke andar bekaar spaces kaise mitayein, 200000 characters par bhi tezi se?**

```text
Input                  Output
2                      15 [SEND MONEY SOON]
  SEND   MONEY  SOON   13 [REACHED SAFE.]
REACHED SAFE .
```

Pehle telegram mein shuru ke do spaces kabhi likhe hi nahi jaate, aur har lamba silsila ek space banta hai, jisse `15` characters bachte hain.

## Samasya samjho

- Space tabhi rehta hai jab wo do bachne wale characters ke beech ho.
- `.`, `,` ya `?` se pehle ka space kabhi nahi rehta.
- Return hui length wahi index hai jahan `'\0'` lagta hai.

> **Note:** space ka faisla tabhi hota hai jab agla asli character pata ho.

## Hal tak pahuncho

### Example 1: ek space jise gayab hona hai

`HI  ,  OK ` lo. `H` aur `I` likhe jaate hain. Do spaces sirf `gap` set karte hain. Comma punctuation hai, to space chhod kar `,` likha jaata hai. Agle spaces ke baad `O` punctuation nahi hai, to ek space aur `O` likhe jaate hain, phir `K`. Aakhri space sirf `gap` set karta hai aur bhula diya jaata hai. Result `HI, OK` hai.

**Kyun ye example?** ek hi string teeno rules dikhati hai.

### Brute force

Har bekaar space ke liye poori tail left khiskao. 100000 aise spaces aur 100000 characters ki tail par lagbhag dus arab moves ho jaate hain.

### Optimal

Read index `r`, write index `w` aur flag `gap` rakho. Space sirf flag set karta hai. Kisi aur character par, flag set ho, `w > 0` ho aur character un teen marks mein se na ho, to pehle ek space likho. Phir character likho. `w` kabhi `r` se aage nahi jaata, isliye koi bina padha character mitta nahi. Ant mein `s[w] = '\0'` rakho.

## Code likho

Input padho, `squeeze` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: aakhri `'\0'` bhool jaana, jisse purani tail dikhti rehti hai.

**Bahut characters hataane hon to bachne walon ko ek baar aage copy karo.**
