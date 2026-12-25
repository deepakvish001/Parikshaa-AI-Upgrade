## Samasya

**Wo plots gino jinka paani dono talab tak pahunch sakta hai.**

```text
Input   Output
3 3     6
1 2 3
2 5 4
3 4 5
```

Upar baayen kone ke 1 aur dono 2 purane talab par hain, par naye talab tak neeche nahi ja sakte. Baaki 6 plot dono tak jaate hain.

## Samasya samjho

- Paani sirf side se jude plots ke beech chalta hai, aur kabhi oonche plot par nahi.
- Upar ya baayin side wala plot pehle se purane talab par hai. Neeche ya daayin side wala naye talab par hai.
- Ek plot ke dono raaste alag hain, isliye har talab ko alag check kar sakte ho.

> **Note:** Raasta kisi bhi disha me mud sakta hai, thodi der talab se door bhi.

## Hal tak pahuncho

### Example 1: ek chhota tila

Rows `1 2`, `2 3` lo. Upar baayan plot (1) purane talab ki side par hai, par uske padosi oonche hain, isliye wo naye talab tak nahi ja sakta. Baaki teen plots neeche ya daayin side par hain ya wahan beh sakte hain, aur purane talab tak bhi jaate hain. Jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki ek talab ki side par hona doosre talab ke baare me kuch nahi batata.

### Brute force

Har plot se neeche ki taraf search karo aur dekho ki dono talab chhute hain ya nahi. 90000 plots par ye lagbhag 8 billion visits tak jaata hai, bahut slow.

### Optimal

Bahaav ko ulta karo. Paani barabar ya neeche padosi par jaata hai, to ulte hum barabar ya oonche padosi par jaate hain. Ek talab ke saare side plots ko shuru me hi ek search me daalo. Jahan tak wo pahunche, wahan se paani us talab tak jaata hai. Doosre talab ke liye yahi karo aur do baar mark hue plots gino. Har plot har talab ke liye ek baar dikhta hai.

## Code likho

Input padho, `bothPonds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-ponds-rain-plots-run]]

Time complexity O(n·m) hai aur extra space O(n·m) hai.

Aam galti: purane talab ke liye sirf upar aur baayen chalna. Paani pehle neeche ya daayen jaakar bhi pahunch sakta hai.

**Jab bahut saare starts ek hi target ke baare me poochhen, to target se ulta search karo.**
