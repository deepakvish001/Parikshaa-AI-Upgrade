## Samasya

**Kaunsi class do drum threads ko a aur b beats ke bundles mein, pakke order mein, bina atke bajwati hai?**

```text
Input     Output
1         DTDTDT
1 1 3 3
```

`a = 1` aur `b = 1` hai to har beat ke baad baari badalti hai, isliye line alternate hoti hai aur `D` se shuru hoti hai, chahe tasha thread pehle start hua ho.

## Samasya samjho

- `side` batata hai kaunsa thread call kar raha hai; dono threads ek hi object par `beat` call karte hain.
- `x` aur `y` totals hain, isliye object jaan sakta hai ki koi side khatam ho gayi.

> **Note:** khatam ho chuki side dobara call nahi karegi, isliye baari use kabhi mat do.

## Hal tak pahuncho

### Example 1: ek side ki beats khatam

`a = 2`, `b = 2`, `x = 5`, `y = 1` lo. Dhol do beats bajakar baari deta hai. Tasha apni akeli beat bajata hai; ab uske paas kuch nahi, to baari jaldi khatam. Dhol do bajata hai, dekhta hai doosri side khaali hai aur baari apne paas rakhta hai, phir aakhri beat bajata hai. Line `DDTDDD` hai.

**Kyun ye example?** isme dono khaas case dikhte hain, chhoti baari aur wo baari jo kabhi di nahi jaati.

### Brute force

Bina threads ke ek loop poori line likh deta. Yahan beats do threads se aati hain aur scheduler kisi ko bhi chala sakta hai, isliye order class ko khud banana padta hai.

### Optimal

`beat` ko `synchronized` banao. Jab tak baari doosri side ki hai, thread `while` loop mein wait karta hai. Phir hit karta hai, apni ginti ghatata hai aur is baari ki beats badhata hai. Baari tabhi badalti hai jab bundle poora ho ya side khaali ho, aur doosri side ke paas beats hon. Phir `notifyAll()` ruke hue thread ko jagata hai.

## Code likho

Ek `DrumTurns` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(x + y) hai aur extra space O(1) hai.

Aam galti: bundle poora hote hi har baar baari badal dena. Tab lambi side ki aakhri beats us saathi ka intezaar karti hain jo ghar ja chuka hai.

**Kisi ko uski baari ke liye jagane se pehle dekho ki wo aayega bhi ya nahi.**
