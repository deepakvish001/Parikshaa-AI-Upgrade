## Samasya

**Grid lines par ek band loop banao jisme andar ki values minus taar sabse bada ho.**

```text
Input   Output
1 2 1   3
5 4
```

Dono cells ke loop me 6 sides hain aur wo 9 - 6 = 3 deta hai. Har cell akela isse kam deta hai.

## Samasya samjho

- Har point par taar ki 0 ya 2 sides hoti hain.
- Theek ek loop hai, isliye do alag hisse mana hain, aur beech me chhed bhi mana hai.
- Jawab negative ho sakta hai, kyunki ek loop banana hi hai.

> **Note:** Hum points dekhte hain, cells nahi. 8 cells ki row me 9 points hain.

## Hal tak pahuncho

### Example 1: teen columns ka cup

Taar dono bahar wali sides par neeche jaaye aur khaali beech wale column ke chaaron taraf bhi. Upar ki rows me border par chaar khule ends hain: left, right, left, right. Khaali column ke neeche doosra aur teesra end milte hain: ek right end aur ek left end. Wo alag tukdon ke hain, isliye ye chalega, aur left, right bachta hai. Sabse neeche ye dono milte hain aur loop poora ho jaata hai.

**Kyun ye example?** Isme do tukdon ka judna aur loop ka khatam hona dono dikhte hain.

### Brute force

Cells ka har set try karo. 160 cells me ye namumkin hai.

### Optimal

Points par chalo. State me khule ends ke left aur right brackets hain. Jis point par koi end nahi, wahan nayi jodi shuru karo ya use chhod do. Ek end ho to neeche ya right jaao. Do ends hon to unhe jodo; agar dono left ends hain ya dono right ends, to partner ka bracket palto. Ek hi tukde ke ends tabhi mil sakte hain jab aur kuch khula na ho. Cell andar hai jab uske left me khadi sides ki ginti odd ho.

## Code likho

Input padho, `bestLoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bee-meadow-single-fence-loop-run]]

Time complexity O(n · m · B · m), B ≤ 2188 is the number of bracket states for m = 8 hai aur extra space O(B) hai.

Aam galti: doosre tukde khule hon tab ek tukda band karna. Isse kai loops ban jaate hain.

**Border ko pehle se pata hai ki andar kya hai: uski sides modulo 2 gino.**
