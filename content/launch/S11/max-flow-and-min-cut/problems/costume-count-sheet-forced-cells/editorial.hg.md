## Samasya

**Har cell ke liye batao ki har filling me wahan kaunsa number hai, ya `-1` agar fillings alag hain.**

```text
Input   Output
2 2     -1 -1
1 1     -1 -1
1 1
1 1
1 1
```

Filling ke dono ek alag shelf aur alag tarah me hone chahiye, to do diagonal fillings hain aur har cell unke beech badalta hai.

## Samasya samjho

- Filling ek flow hai: source se shelf `rowNeed`, shelf se tarah `cap`, tarah se sink `colNeed`.
- Filling tabhi hai jab dono sums barabar hon aur max flow us sum tak pahunche.
- Sawaal saari fillings ke baare me hai, us ek ke nahi jo tumhare program ko mili.

> **Note:** Fillings ki list banane ki zaroorat nahi. Ek filling aur uska residual graph baaki sab bata dete hain.

## Hal tak pahuncho

### Example 1: aadha bhara cell jo hil nahi sakta

Shelves ko 5 aur 3, tarahon ko 2 aur 6 chahiye, aur shelf 2 par tarah 1 nahi ho sakti. To shelf 2 par tarah 2 ke 3 hain, shelf 1 par tarah 1 ke 2 aur tarah 2 ke 3. Pehla cell limit 9 me se 2 hai, phir bhi kabhi nahi badalta.

**Kyun ye example?** 0 aur limit ke beech wala cell free lagta hai, par wo tabhi hilta hai jab baaki cells ka poora loop uske saath hil sake.

### Brute force

Saari fillings ginna exponential hai. Har cell ke liye naya max flow sahi hai, par 3200 flows bahut slow hain.

### Optimal

Ek filling `x` lo. Residual graph me shelf se tarah arc tab hai jab `x < cap`, aur tarah se shelf tab jab `x > 0`. Doosri filling kuch cycles se alag hoti hai. To cell upar ja sakta hai agar uski tarah se uski shelf tak raasta ho, aur neeche agar shelf se tarah tak. Dono searches me usi cell ka seedha arc mat lo, kyunki jaakar wapas aana kuch nahi badalta.

## Code likho

Input padho, `fixedCells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:costume-count-sheet-forced-cel-run]]

Time complexity O(max flow + r² · c²) hai aur extra space O((r + c)²) hai.

Aam galti: strongly connected components lena. Aadhe bhare cell ke do arcs khud ek component bana dete hain, aur tum use free kah dete ho.

**Ek solution aur uske residual cycles se har doosra solution milta hai.**
