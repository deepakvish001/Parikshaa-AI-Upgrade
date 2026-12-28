## Samasya

**Har row ke liye nikalo ki curve ko average ke baad lagane ke bajaay pehle lagane par kitna zyada milta hai, teen curves ke liye.**

```text
Input       Output
1           1.000000000 0.433780830 0.143841036
2 2         0.000000000 0.000000000 0.000000000
1 1
1.00 3.00
2.00 2.00
```

Values 1 aur 3 ka mean 2 hai. Unke squares ka mean 5 hai, jabki mean ka square 4 hai, isliye pehla gap 1 hai.

## Samasya samjho

- Koi gap kabhi 0 se kam nahi hota; wo 0 tabhi hai jab ek hi value ho sakti ho.
- Pehla gap variance hai, total weight se divide karke.
- Doosra gap logs ka farq hai, isliye wo store hone laayak chhota rehta hai.

> **Note:** Teesra gap ordinary mean divided by geometric mean ka log hai, jo batata hai ki row kitni asamaan hai.

## Hal tak pahuncho

### Example 1: kabhi kabhi aane wali badi value

Values 2 aur 6, weights 3 aur 1. Mean 3 hai. Dooriyan -1 aur 3 hain, isliye pehla gap (3·1 + 1·9) / 4 = 3 hai. Teesra log 3 - (3·log 2 + log 6) / 4 = 0.131 hai.

**Kyun ye example?** Isse dikhta hai ki weights mean mein bhi aate hain aur gap mein bhi.

### Brute force

Definitions ko seedha type karo. Aam floats mein $e^{1000}$ infinite hai, aur $10^{12}$ ke paas ke do squares mein sirf kareeb chaar decimals bachte hain. 60 digits wale numbers dono theek karte hain, par dheere.

### Optimal

Jo values kabhi nahi hoti unhe hatao. Har row se mean ghatao: square ka gap in dooriyon ke square ka mean hai. Exponential ke liye sabse badi doori bhi ghatao, taaki har power 0 ya kam ho aur ek theek 0 ho; log ke baad use wapas jodo. Teesre gap ke liye mean ko values se divide karke log lo.

## Code likho

Input padho, `order_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: Row ki sabse badi value se khiskana jabki uska weight 0 hai. Tab saare asli terms 0 ban jaate hain aur log minus infinity deta hai.

**Do bade numbers ke farq ke saath nahi, beech se doori ke saath kaam karo.**
