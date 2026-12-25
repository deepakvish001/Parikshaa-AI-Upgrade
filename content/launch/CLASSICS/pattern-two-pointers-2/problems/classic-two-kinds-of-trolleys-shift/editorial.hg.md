## Samasya

**Batao ki `before` ki trolleys ko dhakel kar `after` wali jagah par laaya ja sakta hai ya nahi.**

```text
Input      Output
1          YES
R__LR__L
_RL__RL_
```

Dono rows ke letters R, L, R, L padhte hain. Pehli R spot 0 se 1, pehli L 3 se 2, doosri R 4 se 5 aur doosri L 7 se 6 jaati hai. Har move allowed direction me hai.

## Samasya samjho

- `_` khaali spot hai, to sirf letters trolleys hain.
- Trolley ek baar me ek spot chalti hai aur doosri ke upar se nahi koodti.
- Zero moves bhi allowed hain.

> **Note:** Koi trolley doosri ko paar nahi kar sakti, isliye letters ka order hamesha ke liye fix hai.

## Hal tak pahuncho

### Example 1: ek row jisme ek letter galat direction me jaata hai

`before = _R_L` aur `after = R__L` lo. Blanks ke bina dono R L padhte hain. R pehle spot 1 par thi, baad me spot 0 par. R left nahi ja sakti, to jawab NO hai.

**Kyun ye example?** Letters milte hain, phir bhi jawab NO hai. Isse dikhta hai ki sirf order kaafi nahi hai.

### Brute force

Har pahunchi hui row se har mumkin dhakka aazmao. Bahut blanks wali patri me rows ki ginti bahut badi hoti hai, to ye sirf chhoti patri par chalta hai.

### Optimal

Trolleys ka order nahi badalta, to `before` ki pehli trolley hi `after` ki pehli trolley hai, aur aage bhi aise hi. Dono rows me ek-ek index rakho. Blanks chhodo, phir dono trolleys milao. Letter same hona chahiye. `L` ke liye purana spot naye spot par ya uske right me ho, aur `R` ke liye ulta. Dono rows saath me khatam honi chahiye. Ye shartein poori hon to trolleys ko ek-ek karke chalaya ja sakta hai, to jawab YES hai.

## Code likho

Input padho, `canShift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-kinds-of-trolleys-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf ye dekhna ki letters order me milte hain. Direction ka niyam bhi utna hi zaroori hai, dono tarah ki trolley ke liye.

**Jab pieces ek doosre ko paar nahi kar sakte, to unhe order me milao aur har ek ko alag check karo.**
