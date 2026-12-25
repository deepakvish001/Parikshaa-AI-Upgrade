## Samasya

**Wo student batao jiske jaane se sabse zyada students bina study partner ke reh jaate hain.**

```text
Input   Output
7 7     5 2
1 2
1 3
1 4
2 3
3 4
5 6
5 7
```

Students 6 aur 7 ka ek hi partner hai, student 5. Jab 5 jaata hai to dono akele ho jaate hain, to jawab 5 aur ginti 2 hai. Student 1 ke teen partners hain, par sabke paas doosra partner bacha rehta hai.

## Samasya samjho

- Ek pair do students ke beech ek edge hai, aur partners ki ginti degree hai.
- Jiska kabhi koi partner tha hi nahi, use nahi ginte.
- Agar kisi ke jaane se koi akela nahi hota, to jawab student 1 aur 0 hai.

> **Note:** Ek student ko hatane se sirf uske partners par asar padta hai, to baaki kisi ko check karne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: ek chhoti chain

4 students lo jinke pairs 1-2, 2-3, 3-4 hain. Degrees 1, 2, 2, 1 hain. Student 1 ka ek hi partner hai, to student 2 ko 1 point milta hai. Student 4 ka bhi ek partner hai, to student 3 ko 1 point. Dono ke paas 1 hai, aur tie me student 2 jeetta hai.

**Kyun ye example?** Do students barabar hain, aur dono sirf ek hi insaan ko akela chhodte hain, to tie ka niyam kaam aata hai.

### Brute force

Har student ko hatao, saare partners dobara gino aur zero dhoondo. Ye n guna m steps hain, sabse bade size par karib 3 · 10^9.

### Optimal

Student v kisi ko tabhi akela chhodta hai jab us partner ka exactly ek partner ho, yaani v. Pehle har student ki degree gino. Phir har pair ek baar padho. Agar `degree[b]` 1 hai, to `a` ki ginti me 1 jodo, aur ulta bhi. Aakhir me sabse badi ginti wala pehla student lo.

## Code likho

Input padho, `whoMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-moves-out-partners-left-al-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sabse zyada partners wale student ko chunna. Zyada partners se kuch nahi hota agar har ek ke paas koi aur saathi hai.

**Poochho ki hatane se asal me kis par asar padta hai, aur wahi seedha gino.**
