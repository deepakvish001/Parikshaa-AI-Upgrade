## Samasya

**Wo island batao jahan dono dost pahunch sakein aur rides ka bada number sabse chhota ho.**

```text
Input     Output
4 3 1 4   1 2
1 2
1
2 3
1 1
4
2
1 1
2
3
```

Company 1 Asha ko island 1 se 2 ya 3 le jaati hai. Bela company 2 se 4 se 2, aur company 3 se 2 se 3 jaati hai. Island 2 par dono ko 1 ride lagti hai, jo island 3 se behtar hai.

## Samasya samjho

- Rides sirf pick-up islands se drop islands ki taraf jaati hain.
- Island ka score dono counts me se bada wala hai.
- Barabari me chhota island jeetta hai.

> **Note:** Ek company dasiyon hazaar islands ke pairs bana sakti hai.

## Hal tak pahuncho

### Example 1: do companies ki chain

Company A island 1 se islands 2 aur 3 le jaati hai, aur company B island 4 se island 3. Asha 1 par aur Bela 4 par, dono 1 ride me island 3 pahunch sakti hain, to jawab 1 ride, island 3.

**Kyun ye example?** Dono ko alag companies chahiye, aur koi ek doosre tak nahi ja sakta.

### Brute force

Har dost ka set ek ek ride badhao aur har round me saari companies dekho. Lambi chain me ye bahut slow hai.

### Optimal

Har company ka ek node jodo. Pick-up islands us par point karte hain aur wo drop islands par. Ab graph me edges sirf lists ki lambai jitne hain. `s` aur `t` se breadth-first search; ek ride do edges hai, to doori aadhi karo. Islands kram se dekho aur sabse chhoti badi value wala pehla rakho.

## Code likho

Input padho, `meetPoint` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ferry-companies-two-friends-me-run]]

Time complexity O(n + S) hai aur extra space O(n + S) hai.

Aam galti: har pick-up aur drop pair ka link banana. Memory aur time khatam ho jaate hain.

**Jo group sabko sabse jodta hai, wo ek extra node ban jaata hai.**
